"use client";

import { AMAZON_TAG_ES } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

export interface AmazonLiveProduct {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at: string;
}

export interface AmazonLiveVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleResponse {
  ok: boolean;
  action: "bundle";
  country: "ES" | "US";
  partner_tag: string;
  live: boolean;
  reason?: string;
  items: Record<string, AmazonLiveProduct>;
  searches: Record<string, AmazonLiveProduct[]>;
  dimensions: string[];
  variations: AmazonLiveVariation[];
}

export interface FetchAmazonBundleParams {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
  country?: "ES" | "US";
  partnerTag?: string;
}

interface CacheEntry<T> {
  data: T;
  expiresAt: number;
}

const CACHE_TTL_MS = 10 * 60 * 1000;
const REQUEST_TIMEOUT_MS = 6500;
const ASIN_RE = /^[A-Z0-9]{10}$/;

const bundleCache = new Map<string, CacheEntry<AmazonBundleResponse>>();
const inFlightBundles = new Map<string, Promise<AmazonBundleResponse>>();
const searchCache = new Map<string, CacheEntry<AmazonLiveProduct[]>>();
const inFlightSearches = new Map<string, Promise<AmazonLiveProduct[]>>();
const variationsCache = new Map<
  string,
  CacheEntry<{ dimensions: string[]; variations: AmazonLiveVariation[] }>
>();
const inFlightVariations = new Map<
  string,
  Promise<{ dimensions: string[]; variations: AmazonLiveVariation[] }>
>();

function emptyBundle(country: "ES" | "US", partnerTag: string, reason?: string): AmazonBundleResponse {
  return {
    ok: false,
    action: "bundle",
    country,
    partner_tag: partnerTag,
    live: false,
    reason,
    items: {},
    searches: {},
    dimensions: [],
    variations: [],
  };
}

function normalizeAsins(asins?: string[]): string[] {
  if (!Array.isArray(asins)) return [];
  return Array.from(
    new Set(
      asins
        .map((a) => String(a || "").trim().toUpperCase())
        .filter((a) => ASIN_RE.test(a))
    )
  ).slice(0, 10);
}

function normalizeQueries(queries?: string[]): string[] {
  if (!Array.isArray(queries)) return [];
  return Array.from(
    new Set(
      queries
        .map((q) => String(q || "").trim())
        .filter(Boolean)
    )
  );
}

async function fetchJsonWithTimeout<T>(body: Record<string, unknown>, timeoutMs = REQUEST_TIMEOUT_MS): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchSingleBundleChunk(params: {
  asins: string[];
  searchQueries: string[];
  variationAsin: string;
  country: "ES" | "US";
  partnerTag: string;
}): Promise<AmazonBundleResponse> {
  const key = JSON.stringify({
    c: params.country,
    t: params.partnerTag,
    a: params.asins,
    q: params.searchQueries,
    v: params.variationAsin,
  });

  const now = Date.now();
  const cached = bundleCache.get(key);
  if (cached && cached.expiresAt > now) {
    return cached.data;
  }

  const inflight = inFlightBundles.get(key);
  if (inflight) {
    return inflight;
  }

  const promise = (async () => {
    try {
      const payload: Record<string, unknown> = {
        action: "bundle",
        country: params.country,
        partner_tag: params.partnerTag,
      };
      if (params.asins.length > 0) payload.asins = params.asins;
      if (params.searchQueries.length > 0) {
        payload.search_queries = params.searchQueries.slice(0, 6);
      }
      if (ASIN_RE.test(params.variationAsin)) {
        payload.variation_asin = params.variationAsin;
      }

      const data = await fetchJsonWithTimeout<AmazonBundleResponse>(payload);
      const normalized: AmazonBundleResponse = {
        ok: Boolean(data?.ok),
        action: "bundle",
        country: params.country,
        partner_tag: data?.partner_tag || params.partnerTag,
        live: Boolean(data?.live),
        reason: data?.reason,
        items: data?.items && typeof data.items === "object" ? data.items : {},
        searches: data?.searches && typeof data.searches === "object" ? data.searches : {},
        dimensions: Array.isArray(data?.dimensions) ? data.dimensions : [],
        variations: Array.isArray(data?.variations) ? data.variations : [],
      };

      bundleCache.set(key, { data: normalized, expiresAt: Date.now() + CACHE_TTL_MS });

      for (const [q, results] of Object.entries(normalized.searches)) {
        searchCache.set(`${params.country}:${params.partnerTag}:${q.toLowerCase()}`, {
          data: results,
          expiresAt: Date.now() + CACHE_TTL_MS,
        });
      }
      if (params.variationAsin && normalized.variations.length > 0) {
        variationsCache.set(`${params.country}:${params.partnerTag}:${params.variationAsin}`, {
          data: { dimensions: normalized.dimensions, variations: normalized.variations },
          expiresAt: Date.now() + CACHE_TTL_MS,
        });
      }

      return normalized;
    } catch (err) {
      const fallback = emptyBundle(
        params.country,
        params.partnerTag,
        err instanceof Error ? err.message : "network_error"
      );
      bundleCache.set(key, { data: fallback, expiresAt: Date.now() + 60 * 1000 });
      return fallback;
    } finally {
      inFlightBundles.delete(key);
    }
  })();

  inFlightBundles.set(key, promise);
  return promise;
}

/**
 * Deduplicated, in-memory cached client for Amazon Creators API ES bundle endpoint.
 * Supports GetItems (asins), up to 6 SearchItems per call (auto-chunked if >6), and GetVariations.
 */
export async function fetchAmazonBundle(
  params: FetchAmazonBundleParams
): Promise<AmazonBundleResponse> {
  const country = params.country || "ES";
  const partnerTag = params.partnerTag || AMAZON_TAG_ES;
  const asins = normalizeAsins(params.asins);
  const queries = normalizeQueries(params.searchQueries);
  const variationAsin = String(params.variationAsin || "").trim().toUpperCase();
  const validVarAsin = ASIN_RE.test(variationAsin) ? variationAsin : "";

  if (asins.length === 0 && queries.length === 0 && !validVarAsin) {
    return emptyBundle(country, partnerTag, "empty_request");
  }

  if (queries.length <= 6) {
    return fetchSingleBundleChunk({
      asins,
      searchQueries: queries,
      variationAsin: validVarAsin,
      country,
      partnerTag,
    });
  }

  const chunks: Promise<AmazonBundleResponse>[] = [];
  for (let i = 0; i < queries.length; i += 6) {
    chunks.push(
      fetchSingleBundleChunk({
        asins: i === 0 ? asins : [],
        searchQueries: queries.slice(i, i + 6),
        variationAsin: i === 0 ? validVarAsin : "",
        country,
        partnerTag,
      })
    );
  }

  const settled = await Promise.all(chunks);
  const mergedItems: Record<string, AmazonLiveProduct> = {};
  const mergedSearches: Record<string, AmazonLiveProduct[]> = {};
  let mergedDimensions: string[] = [];
  let mergedVariations: AmazonLiveVariation[] = [];
  let anyLive = false;
  let firstReason: string | undefined;

  for (const res of settled) {
    Object.assign(mergedItems, res.items);
    Object.assign(mergedSearches, res.searches);
    if (res.variations.length > 0 && mergedVariations.length === 0) {
      mergedVariations = res.variations;
      mergedDimensions = res.dimensions;
    }
    if (res.live) anyLive = true;
    if (!firstReason && res.reason) firstReason = res.reason;
  }

  return {
    ok: settled.some((r) => r.ok),
    action: "bundle",
    country,
    partner_tag: partnerTag,
    live: anyLive,
    reason: anyLive ? undefined : firstReason,
    items: mergedItems,
    searches: mergedSearches,
    dimensions: mergedDimensions,
    variations: mergedVariations,
  };
}

export async function fetchAmazonAlternatives(
  query: string,
  partnerTag = AMAZON_TAG_ES
): Promise<AmazonLiveProduct[]> {
  const clean = query.trim();
  if (!clean) return [];
  const key = `ES:${partnerTag}:${clean.toLowerCase()}`;
  const now = Date.now();
  const cached = searchCache.get(key);
  if (cached && cached.expiresAt > now) {
    return cached.data;
  }
  const inflight = inFlightSearches.get(key);
  if (inflight) return inflight;

  const promise = (async () => {
    try {
      const data = await fetchJsonWithTimeout<{ ok?: boolean; results?: AmazonLiveProduct[] }>({
        action: "search",
        country: "ES",
        partner_tag: partnerTag,
        keywords: clean,
        limit: 4,
      });
      const results = Array.isArray(data?.results) ? data.results : [];
      searchCache.set(key, { data: results, expiresAt: Date.now() + CACHE_TTL_MS });
      return results;
    } catch {
      return [];
    } finally {
      inFlightSearches.delete(key);
    }
  })();

  inFlightSearches.set(key, promise);
  return promise;
}

export async function fetchAmazonVariations(
  asin: string,
  partnerTag = AMAZON_TAG_ES
): Promise<{ dimensions: string[]; variations: AmazonLiveVariation[] }> {
  const clean = asin.trim().toUpperCase();
  if (!ASIN_RE.test(clean)) return { dimensions: [], variations: [] };

  const key = `ES:${partnerTag}:${clean}`;
  const now = Date.now();
  const cached = variationsCache.get(key);
  if (cached && cached.expiresAt > now) {
    return cached.data;
  }
  const inflight = inFlightVariations.get(key);
  if (inflight) return inflight;

  const promise = (async () => {
    try {
      const data = await fetchJsonWithTimeout<{
        ok?: boolean;
        dimensions?: string[];
        variations?: AmazonLiveVariation[];
      }>({
        action: "variations",
        country: "ES",
        partner_tag: partnerTag,
        asin: clean,
      });
      const out = {
        dimensions: Array.isArray(data?.dimensions) ? data.dimensions : [],
        variations: Array.isArray(data?.variations) ? data.variations : [],
      };
      variationsCache.set(key, { data: out, expiresAt: Date.now() + CACHE_TTL_MS });
      return out;
    } catch {
      return { dimensions: [], variations: [] };
    } finally {
      inFlightVariations.delete(key);
    }
  })();

  inFlightVariations.set(key, promise);
  return promise;
}

export function formatFetchedAtEs(iso?: string | null): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  try {
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Madrid",
    }).format(date);
  } catch {
    return date.toISOString().slice(0, 16).replace("T", " ");
  }
}

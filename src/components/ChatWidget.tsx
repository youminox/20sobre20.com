"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { CHAT_ENDPOINT, GRILL_FLARE_EVENT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import { formatFetchedAtEs } from "@/lib/amazon-creators-client";

interface ChatRecommendedProduct {
  id?: string;
  asin?: string | null;
  title: string;
  badge?: string | null;
  reason?: string | null;
  category?: string | null;
  image_url?: string | null;
  url: string;
  country?: "ES" | "US";
  partner_tag?: string;
  live?: boolean;
  price_display?: string | null;
  list_price_display?: string | null;
  savings_percentage?: number | null;
  in_stock?: boolean | null;
  is_out_of_stock?: boolean;
  fetched_at?: string | null;
}

interface Msg {
  role: "user" | "assistant";
  content: string;
  options?: string[];
  recommended_products?: ChatRecommendedProduct[];
}

const HEAT_BG_COLORS = [
  "#6b1a2c", // 0: default burdeos
  "#881928", // 1: warming
  "#a61c24", // 2: glowing red
  "#c6221e", // 3: hot red
  "#dc2626", // 4: incandescent red
  "#ea3e14", // 5: forge orange-red
  "#f9530b", // 6: about to burn
  "#17100d", // 7: charred glowing coal
];

const BURN_SPARKS: Array<{ sx: string; sy: string; delay: string }> = [
  { sx: "-34px", sy: "-28px", delay: "0ms" },
  { sx: "-14px", sy: "-40px", delay: "35ms" },
  { sx: "6px", sy: "-44px", delay: "60ms" },
  { sx: "26px", sy: "-34px", delay: "25ms" },
  { sx: "40px", sy: "-16px", delay: "80ms" },
  { sx: "-42px", sy: "-10px", delay: "50ms" },
  { sx: "18px", sy: "-24px", delay: "110ms" },
  { sx: "-22px", sy: "-20px", delay: "95ms" },
];

function getOrCreateVisitorId(): string {
  if (typeof window === "undefined") return "anon";
  const key = "v20_visitor_id";
  let id = window.localStorage.getItem(key);
  if (!id) {
    id = "v20-" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
    window.localStorage.setItem(key, id);
  }
  return id;
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const openRef = useRef(false);
  const [tab, setTab] = useState<"chat" | "reserve">("chat");
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "¡Hola! Soy El Parrillero IA de 20sobre20 (veinte sobre veinte) en Punta Hermosa. Te ayudo a elegir cortes según cuántas personas vienen y tu presupuesto, explicarte nuestra maduración seca de 21 días o Wagyu BMS 8-9, y reservar tu mesa por WhatsApp.",
      options: [
        "Armar cena para 4 personas con S/500",
        "¿Qué corte recomiendas para compartir?",
        "Ver horarios y cómo llegar a Punta Hermosa",
      ],
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [failedProductImgs, setFailedProductImgs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegionChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("v20-region-change", onRegionChange);
    return () => window.removeEventListener("v20-region-change", onRegionChange);
  }, []);

  const trackChatProductClick = (prod: ChatRecommendedProduct) => {
    try {
      fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          action: "track_click",
          session_id: sessionId,
          visitor_id: getOrCreateVisitorId(),
          article_slug: prod.asin || prod.id || "chat-product",
          article_title: prod.title,
          category: prod.category || "amazon-chat-product",
          target_url: prod.url,
          page_url: typeof window !== "undefined" ? window.location.href : "",
        }),
      }).catch(() => {});
    } catch {
      // never block navigation
    }
  };

  // 7-click progressive heat & burned-coal teaser bubble state
  const [heatClicks, setHeatClicks] = useState(0);
  const [showBurnBubble, setShowBurnBubble] = useState(false);
  const [sparkKey, setSparkKey] = useState(0);
  const coolDelayTimerRef = useRef<number | null>(null);
  const coolStepIntervalRef = useRef<number | null>(null);

  // Reservation lead state
  const [resName, setResName] = useState("");
  const [resGuests, setResGuests] = useState("2");
  const [resDate, setResDate] = useState("");
  const [resTime, setResTime] = useState("20:00");
  const [resOccasion, setResOccasion] = useState("Cena");
  const [resNotes, setResNotes] = useState("");
  const [resLoading, setResLoading] = useState(false);
  const [resWaUrl, setResWaUrl] = useState<string | null>(null);

  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    openRef.current = open;
    if (open) {
      setShowBurnBubble(false);
    }
  }, [open]);

  useEffect(() => {
    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages((prev) =>
            prev.length === 1 ? [{ ...prev[0], content: d.config.welcome_message }] : prev
          );
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open, tab]);

  // Listen for Hero grill flare clicks: progressive red-hot fill (1..6) -> burned coal + bubble (7)
  useEffect(() => {
    const clearCooldownTimers = () => {
      if (coolDelayTimerRef.current) {
        window.clearTimeout(coolDelayTimerRef.current);
        coolDelayTimerRef.current = null;
      }
      if (coolStepIntervalRef.current) {
        window.clearInterval(coolStepIntervalRef.current);
        coolStepIntervalRef.current = null;
      }
    };

    const onGrillFlare = () => {
      clearCooldownTimers();

      setHeatClicks((prev) => {
        const next = Math.min(7, prev + 1);
        if (next === 7) {
          setSparkKey((k) => k + 1);
          if (!openRef.current) {
            setShowBurnBubble(true);
          }
        }
        return next;
      });

      // Keep accumulated heat for 25s before cooling step-by-step (only cools clicks < 7)
      coolDelayTimerRef.current = window.setTimeout(() => {
        coolStepIntervalRef.current = window.setInterval(() => {
          setHeatClicks((curr) => {
            if (curr <= 0 || curr >= 7) {
              if (coolStepIntervalRef.current) {
                window.clearInterval(coolStepIntervalRef.current);
                coolStepIntervalRef.current = null;
              }
              return curr;
            }
            return curr - 1;
          });
        }, 2500);
      }, 25000);
    };

    window.addEventListener(GRILL_FLARE_EVENT, onGrillFlare);
    return () => {
      window.removeEventListener(GRILL_FLARE_EVENT, onGrillFlare);
      clearCooldownTimers();
    };
  }, []);

  const sendMessage = async (text: string) => {
    const clean = text.trim();
    if (!clean || loading) return;
    setTab("chat");
    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          session_id: sessionId,
          visitor_id: getOrCreateVisitorId(),
          page_url: window.location.href,
          region,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.session_id) setSessionId(data.session_id);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data?.reply ||
            "Puedes revisar nuestra carta completa en /carta/ o escribirnos por WhatsApp al +51 980 930 321.",
          options: Array.isArray(data?.suggested_options) ? data.suggested_options : undefined,
          recommended_products: Array.isArray(data?.recommended_products)
            ? data.recommended_products
            : undefined,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Hubo un problema de conexión momentáneo. Puedes reservar directo por WhatsApp al +51 980 930 321 o intentar de nuevo.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ prompt?: string; tab?: "chat" | "reserve" }>).detail;
      const prompt = detail?.prompt || "";
      const nextTab = detail?.tab === "reserve" ? "reserve" : "chat";
      setShowBurnBubble(false);
      setOpen(true);
      setTab(nextTab);
      if (prompt && nextTab === "chat") {
        sendMessage(prompt);
      }
    };
    window.addEventListener(OPEN_CHAT_EVENT, handler);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleReserveSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!resName.trim() || resLoading) return;
    setResLoading(true);
    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "save_lead",
          session_id: sessionId,
          visitor_id: getOrCreateVisitorId(),
          customer_name: resName.trim(),
          guests_count: Number(resGuests) || 2,
          reservation_date: resDate,
          reservation_time: resTime,
          occasion: resOccasion,
          notes: resNotes.trim(),
        }),
      });
      const json = await res.json();
      if (json?.ok && json.whatsapp_url) {
        setResWaUrl(json.whatsapp_url);
        window.open(json.whatsapp_url, "_blank", "noopener,noreferrer");
      }
    } finally {
      setResLoading(false);
    }
  };

  const isBurned = heatClicks >= 7;
  const isHotShake = heatClicks === 5 || heatClicks === 6;
  const fillPct = isBurned ? 100 : Math.round((heatClicks / 7) * 100);
  const bgHex = HEAT_BG_COLORS[Math.min(7, heatClicks)];

  const triggerGlow =
    heatClicks === 0
      ? "0 12px 35px rgba(0,0,0,0.65)"
      : isBurned
        ? "0 12px 35px rgba(0,0,0,0.85), 0 0 26px rgba(234,88,12,0.72), inset 0 0 16px rgba(239,68,68,0.52)"
        : `0 12px 32px rgba(0,0,0,0.68), 0 0 ${12 + heatClicks * 4}px rgba(239, 68, 68, ${
            0.3 + heatClicks * 0.1
          })`;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* 7-Click Burn-Out Proactive AI Speech Bubble */}
      {showBurnBubble && !open && (
        <div
          role="dialog"
          aria-label="Mensaje de El Parrillero IA"
          className="relative mb-3.5 w-[290px] sm:w-[316px] max-w-[calc(100vw-2.5rem)] rounded-2xl border border-[#f97316]/60 bg-[#18110e]/96 p-3.5 text-[#efe3cf] shadow-[0_20px_50px_rgba(0,0,0,0.78),0_0_24px_rgba(234,88,12,0.3)] backdrop-blur-md animate-[v20BubblePop_0.38s_cubic-bezier(0.22,1,0.36,1)]"
        >
          <button
            type="button"
            onClick={() => setShowBurnBubble(false)}
            aria-label="Cerrar mensaje"
            className="absolute right-2.5 top-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-[11px] text-[#efe3cf]/80 hover:bg-white/20 hover:text-white cursor-pointer"
          >
            ✕
          </button>

          <button
            type="button"
            onClick={() => {
              setShowBurnBubble(false);
              setOpen(true);
              setTab("chat");
            }}
            className="block w-full pr-6 text-left cursor-pointer"
          >
            <p className="font-mono text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#fb923c]">
              El Parrillero IA · Al rojo vivo
            </p>
            <p className="mt-1 text-[13px] font-semibold leading-snug text-[#fff7ed]">
              ¡Hola! 🔥 Veo que estás interesado, pregúntame lo que desees.
            </p>
          </button>

          <div className="mt-3 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setShowBurnBubble(false);
                setOpen(true);
                setTab("chat");
                sendMessage(
                  "Recomiéndame el mejor corte de la carta según cuántas personas somos y presupuesto."
                );
              }}
              className="rounded-full border border-[#f97316]/45 bg-[#2a160d] px-2.5 py-1 text-[10.5px] font-semibold text-[#fed7aa] hover:bg-[#f97316] hover:text-[#140d0a] transition-colors cursor-pointer"
            >
              🥩 Recomiéndame un corte
            </button>
            <button
              type="button"
              onClick={() => {
                setShowBurnBubble(false);
                setOpen(true);
                setTab("reserve");
              }}
              className="rounded-full border border-[#efe3cf]/25 bg-white/8 px-2.5 py-1 text-[10.5px] font-semibold text-[#efe3cf] hover:border-[#e09a43] hover:text-[#e09a43] transition-colors cursor-pointer"
            >
              📅 Reservar mesa
            </button>
          </div>

          {/* Speech bubble pointer triangle toward button */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 right-8 h-3.5 w-3.5 rotate-45 border-b border-r border-[#f97316]/60 bg-[#18110e]"
          />
        </div>
      )}

      {open && (
        <div className="mb-3 flex h-[540px] w-[355px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-[#b9803a]/40 bg-[#23150e] text-[#f6ecdc] shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
          {/* Header */}
          <div className="bg-[#6b1a2c] px-4 py-3.5 text-[#f6ecdc]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1a0f0a]/45 text-sm">
                  🔥
                </span>
                <div>
                  <p className="font-editorial text-sm font-bold leading-tight">
                    El Parrillero IA · 20sobre20
                  </p>
                  <p className="font-mono text-[10px]">
                    {loading ? (
                      <span className="font-semibold text-emerald-300 animate-pulse">
                        Escribiendo...
                      </span>
                    ) : (
                      <span className="text-[#f6ecdc]/80">
                        En línea · Sommelier de carnes y reservas
                      </span>
                    )}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar chat"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-black/25 text-xs hover:bg-black/45 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Dual Tabs: Chat IA | Reservar Mesa */}
            <div className="mt-3 grid grid-cols-2 gap-1.5 rounded-xl bg-black/25 p-1 text-[11px] font-bold">
              <button
                type="button"
                onClick={() => setTab("chat")}
                className={`rounded-lg py-1.5 transition-colors cursor-pointer ${
                  tab === "chat" ? "bg-[#efe3cf] text-[#16120f]" : "text-[#efe3cf]/80"
                }`}
              >
                ✨ Chat IA
              </button>
              <button
                type="button"
                onClick={() => setTab("reserve")}
                className={`rounded-lg py-1.5 transition-colors cursor-pointer ${
                  tab === "reserve" ? "bg-[#efe3cf] text-[#16120f]" : "text-[#efe3cf]/80"
                }`}
              >
                🍽️ Reservar Mesa
              </button>
            </div>
          </div>

          {tab === "chat" ? (
            <>
              <div ref={listRef} className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.map((m, i) => (
                  <div key={i} className="space-y-2">
                    <div
                      className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                        m.role === "user"
                          ? "ml-auto rounded-br-sm bg-[#6b1a2c] text-[#efe3cf]"
                          : "rounded-bl-sm border border-[#efe3cf]/12 bg-[#1c1613] text-[#efe3cf]/92"
                      }`}
                    >
                      {m.content}
                    </div>
                    {m.role === "assistant" &&
                      Array.isArray(m.recommended_products) &&
                      m.recommended_products.length > 0 && (
                        <div className="space-y-2 pt-1 max-w-[95%]">
                          <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#e09a43]">
                            🔥 Equipamiento recomendado en Amazon
                          </p>
                          {m.recommended_products.map((prod, pIdx) => {
                            const imgKey = `${i}-${pIdx}-${prod.asin || prod.id || prod.title}`;
                            const showLiveEsPrice =
                              region === "ES" &&
                              prod.country === "ES" &&
                              prod.live === true &&
                              Boolean(prod.price_display);
                            const showImg =
                              Boolean(prod.image_url) && !failedProductImgs[imgKey];
                            const fetchedTxt = showLiveEsPrice
                              ? formatFetchedAtEs(prod.fetched_at)
                              : null;

                            return (
                              <div
                                key={imgKey}
                                className="rounded-2xl border border-[#b9803a]/35 bg-[#19110d] p-2.5 text-[#efe3cf]"
                              >
                                <div className="flex items-start gap-2.5">
                                  {showImg && (
                                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white p-1 border border-[#e7dccb]">
                                      <img
                                        src={prod.image_url || ""}
                                        alt={prod.title}
                                        loading="lazy"
                                        onError={() =>
                                          setFailedProductImgs((prev) => ({
                                            ...prev,
                                            [imgKey]: true,
                                          }))
                                        }
                                        className="max-h-full max-w-full object-contain"
                                      />
                                    </div>
                                  )}
                                  <div className="min-w-0 flex-1">
                                    {prod.badge && (
                                      <span className="inline-block rounded-full bg-[#6b1a2c] px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wide text-[#efe3cf]">
                                        {prod.badge}
                                      </span>
                                    )}
                                    <p className="mt-1 line-clamp-2 text-[11.5px] font-bold leading-snug text-[#fff6ea]">
                                      {prod.title}
                                    </p>
                                    {prod.reason && (
                                      <p className="mt-0.5 line-clamp-2 text-[10.5px] leading-snug text-[#b8aca0]">
                                        {prod.reason}
                                      </p>
                                    )}

                                    {showLiveEsPrice && (
                                      <div className="mt-1.5 flex flex-wrap items-baseline gap-1.5">
                                        <span className="font-mono text-xs font-extrabold text-[#f5d29a]">
                                          {prod.price_display}
                                        </span>
                                        {prod.list_price_display &&
                                          prod.list_price_display !== prod.price_display && (
                                            <span className="font-mono text-[10px] text-[#958a80] line-through">
                                              {prod.list_price_display}
                                            </span>
                                          )}
                                        {typeof prod.savings_percentage === "number" &&
                                          prod.savings_percentage > 0 && (
                                            <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
                                              -{prod.savings_percentage}%
                                            </span>
                                          )}
                                        {prod.in_stock && !prod.is_out_of_stock && (
                                          <span className="font-mono text-[9.5px] font-bold text-emerald-400">
                                            ✓ En stock
                                          </span>
                                        )}
                                      </div>
                                    )}

                                    <div className="mt-2 flex items-center justify-between gap-2">
                                      <a
                                        href={prod.url}
                                        target="_blank"
                                        rel="nofollow sponsored noopener noreferrer"
                                        onClick={() => trackChatProductClick(prod)}
                                        className="inline-flex items-center gap-1 rounded-full bg-[#b9803a] px-2.5 py-1 text-[10.5px] font-extrabold text-[#140d0a] hover:bg-[#e09a43] transition-colors"
                                      >
                                        <span>
                                          {prod.country === "ES"
                                            ? "Ver en Amazon ES →"
                                            : "Ver en Amazon →"}
                                        </span>
                                      </a>
                                      {fetchedTxt && (
                                        <span className="font-mono text-[8.5px] text-[#8d8075]">
                                          Act. {fetchedTxt}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    {m.role === "assistant" && m.options && i === messages.length - 1 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {m.options.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => sendMessage(opt)}
                            className="rounded-full border border-[#b9803a]/40 bg-[#1a1411] px-2.5 py-1 text-[10px] font-semibold text-[#e09a43] hover:bg-[#b9803a]/20 cursor-pointer"
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                {loading && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm border border-[#f6ecdc]/15 bg-[#342015] px-3.5 py-2.5 text-xs text-[#f6ecdc]/90"
                  >
                    <span className="italic font-medium text-[#f0b45d]">Escribiendo</span>
                    <span className="inline-flex items-center gap-1" aria-label="Escribiendo">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#f0b45d] animate-[v20TypingDot_1.2s_ease-in-out_infinite_0ms]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#f0b45d] animate-[v20TypingDot_1.2s_ease-in-out_infinite_160ms]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#f0b45d] animate-[v20TypingDot_1.2s_ease-in-out_infinite_320ms]" />
                    </span>
                  </div>
                )}
              </div>

              <form
                onSubmit={handleSubmit}
                className="flex gap-2 border-t border-[#efe3cf]/12 bg-[#0e0b0a] p-3"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Pregunta por cortes, precios o términos..."
                  className="flex-1 rounded-xl border border-[#efe3cf]/18 bg-[#181310] px-3 py-2 text-xs text-[#efe3cf] placeholder:text-[#7c7168] focus:border-[#b9803a] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="rounded-xl bg-[#b9803a] px-3.5 py-2 text-xs font-bold text-[#120d0b] hover:bg-[#e09a43] disabled:opacity-50 cursor-pointer"
                >
                  Enviar
                </button>
              </form>
            </>
          ) : (
            <form onSubmit={handleReserveSubmit} className="flex-1 overflow-y-auto p-4 space-y-3 text-xs">
              <p className="text-[#a89d92]">
                Completa los datos para registrar tu solicitud y abrir WhatsApp prellenado con el
                equipo de 20sobre20 en Punta Hermosa.
              </p>
              <input
                type="text"
                required
                value={resName}
                onChange={(e) => setResName(e.target.value)}
                placeholder="Tu nombre completo *"
                className="w-full rounded-xl border border-[#efe3cf]/18 bg-[#1a1512] px-3 py-2.5 text-[#efe3cf] placeholder:text-[#7c7168]"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min={1}
                  max={40}
                  value={resGuests}
                  onChange={(e) => setResGuests(e.target.value)}
                  placeholder="Personas"
                  className="rounded-xl border border-[#efe3cf]/18 bg-[#1a1512] px-3 py-2 text-[#efe3cf]"
                />
                <input
                  type="date"
                  value={resDate}
                  onChange={(e) => setResDate(e.target.value)}
                  className="rounded-xl border border-[#efe3cf]/18 bg-[#1a1512] px-3 py-2 text-[#efe3cf]"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="time"
                  value={resTime}
                  onChange={(e) => setResTime(e.target.value)}
                  className="rounded-xl border border-[#efe3cf]/18 bg-[#1a1512] px-3 py-2 text-[#efe3cf]"
                />
                <input
                  type="text"
                  value={resOccasion}
                  onChange={(e) => setResOccasion(e.target.value)}
                  placeholder="Ocasión"
                  className="rounded-xl border border-[#efe3cf]/18 bg-[#1a1512] px-3 py-2 text-[#efe3cf]"
                />
              </div>
              <textarea
                rows={2}
                value={resNotes}
                onChange={(e) => setResNotes(e.target.value)}
                placeholder="¿Algún corte especial (Tomahawk / Wagyu) o alergia?"
                className="w-full rounded-xl border border-[#efe3cf]/18 bg-[#1a1512] px-3 py-2 text-[#efe3cf] placeholder:text-[#7c7168]"
              />
              <button
                type="submit"
                disabled={resLoading}
                className="w-full rounded-xl bg-[#efe3cf] py-2.5 font-bold text-[#16120f] hover:bg-white cursor-pointer"
              >
                {resLoading ? "Registrando..." : "Enviar reserva por WhatsApp →"}
              </button>
              {resWaUrl && (
                <a
                  href={resWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center font-bold text-emerald-400 underline"
                >
                  ✓ Solicitud guardada · Abrir WhatsApp
                </a>
              )}
            </form>
          )}
        </div>
      )}

      {/* Floating Trigger with 7-Click Red-Hot Ignition -> Charred Coal Burn-Out */}
      <div className="relative overflow-visible">
        {/* Click-7 Golden Spark Burst */}
        {sparkKey > 0 && (
          <div
            key={`sparks-${sparkKey}`}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-20"
          >
            {BURN_SPARKS.map((sp, idx) => (
              <span
                key={idx}
                className="absolute h-1.5 w-1.5 rounded-full bg-[#fde047] shadow-[0_0_8px_#fb923c]"
                style={
                  {
                    "--sx": sp.sx,
                    "--sy": sp.sy,
                    animation: `v20SparkPop 650ms cubic-bezier(0.22,1,0.36,1) ${sp.delay} forwards`,
                  } as CSSProperties
                }
              />
            ))}
          </div>
        )}

        {/* Click-7 Subtle Rising Wispy Smoke Above Charred Button */}
        {isBurned && !open && (
          <div aria-hidden="true" className="pointer-events-none absolute -top-3 left-6 z-0 flex gap-3">
            <span className="h-3 w-3 rounded-full bg-[#d6c8bc]/30 blur-[3px] animate-[v20SmokeWisp_2.6s_ease-out_infinite]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#e8ddd3]/25 blur-[3px] animate-[v20SmokeWisp_3.1s_ease-out_0.7s_infinite]" />
          </div>
        )}

        <button
          type="button"
          data-heat-clicks={heatClicks}
          onClick={() => {
            setShowBurnBubble(false);
            setOpen((v) => !v);
          }}
          aria-label="Abrir El Parrillero IA"
          className={`group relative z-10 inline-flex items-center gap-2.5 overflow-hidden rounded-full border px-4 py-3 text-xs font-bold text-[#efe3cf] transition-all duration-300 hover:scale-105 cursor-pointer ${
            isBurned
              ? "border-[#f97316]"
              : heatClicks >= 4
                ? "border-[#fb923c]"
                : "border-[#b9803a]/70"
          }`}
          style={{
            backgroundColor: bgHex,
            boxShadow: triggerGlow,
            animation: isHotShake ? "v20HeatTremor 0.28s linear infinite" : undefined,
          }}
        >
          {/* Rising Internal Liquid Fire Fill (Clicks 1..6) */}
          {heatClicks > 0 && !isBurned && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-0 transition-all duration-500"
              style={{
                height: `${fillPct}%`,
                background:
                  "linear-gradient(0deg, rgba(153,27,27,0.95) 0%, rgba(239,68,68,0.92) 48%, rgba(251,146,60,0.92) 85%, rgba(253,224,71,0.95) 100%)",
                animation: "v20LiquidFlame 1.1s ease-in-out infinite",
              }}
            />
          )}

          {/* Charred Coal Ember Crack Texture (Click 7) */}
          {isBurned && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0"
              style={{
                background:
                  "radial-gradient(circle at 22% 75%, rgba(239,68,68,0.52), transparent 52%), radial-gradient(circle at 78% 30%, rgba(249,115,22,0.44), transparent 48%), linear-gradient(135deg, rgba(23,16,13,0.92) 0%, rgba(42,18,12,0.88) 100%)",
              }}
            />
          )}

          <span
            className={`relative z-10 flex h-6 w-6 items-center justify-center rounded-full text-xs transition-colors ${
              isBurned
                ? "bg-[#f97316] text-[#140d0a] shadow-[0_0_12px_#fde047]"
                : heatClicks >= 3
                  ? "bg-[#fde047] text-[#7c2d12]"
                  : "bg-[#e09a43] text-[#120d0b]"
            }`}
          >
            🔥
          </span>

          <span className="relative z-10 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
            {open ? "Cerrar IA" : "El Parrillero IA"}
          </span>

          {heatClicks > 0 && !isBurned && !open && (
            <span
              aria-hidden="true"
              className="relative z-10 rounded-full bg-black/35 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#fde047]"
            >
              {heatClicks}/7
            </span>
          )}
        </button>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { ITEMS_PER_HUB_PAGE, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const pageNum = Number(page);
  if (!Number.isInteger(pageNum) || pageNum < 2) return {};
  return {
    title: `Guías de Parrilla y Carnes — Página ${pageNum} | ${SITE_NAME}`,
    description: `Página ${pageNum} del índice de guías parrilleras, comparativas de equipamiento y cortes de carne en 20sobre20.com.`,
    alternates: { canonical: `${SITE_URL}/guias/pagina/${pageNum}/` },
  };
}

export default async function GuiasPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = Number(page);
  const articles = getPublishedArticleIndex();
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  if (!Number.isInteger(pageNum) || pageNum < 2 || pageNum > totalPages) {
    notFound();
  }

  return (
    <ClusterHubView
      title={`Guías de Parrilla y Carnes — Página ${pageNum}`}
      subtitle="Comparativas de parrillas, sartenes de hierro fundido, cuchillos, termómetros, cortes de res y técnicas de brasa."
      badge={`Página ${pageNum} de ${totalPages}`}
      articles={articles}
      currentPage={pageNum}
      basePath="/guias"
    />
  );
}

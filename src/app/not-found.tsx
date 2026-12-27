import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-[#0c0b0b] py-28 text-center text-[#efe3cf]">
      <div className="wrap max-w-xl space-y-5">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#b9803a]">Error 404</p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-medium">
          Esta página no está en las brasas.
        </h1>
        <p className="text-sm text-[#a89d92]">
          Puedes volver al inicio de 20sobre20, explorar la carta completa o consultar nuestras
          guías de parrilla y carnes.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            className="rounded-full bg-[#efe3cf] px-6 py-3 text-xs font-bold text-[#16120f]"
          >
            Volver al inicio
          </Link>
          <Link
            href="/carta/"
            className="rounded-full border border-[#efe3cf]/30 px-6 py-3 text-xs font-semibold text-[#efe3cf]"
          >
            Ver la Carta
          </Link>
          <Link
            href="/guias/"
            className="rounded-full border border-[#efe3cf]/30 px-6 py-3 text-xs font-semibold text-[#efe3cf]"
          >
            Guías Parrilleras
          </Link>
        </div>
      </div>
    </section>
  );
}

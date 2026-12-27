const MARQUEE_ITEMS = [
  "ORIGEN PROPIO",
  "GANADERÍA ANGUS & HEREFORD DESDE 2015",
  "MADURACIÓN SECA 21 DÍAS",
  "TRAZABILIDAD POR LOTE",
  "WAGYU BMS 8-9",
  "PUNTA HERMOSA · KM 41.5",
  "EL ÚNICO RESTAURANTE EN EL PERÚ QUE PRODUCE SU PROPIA CARNE",
];

export default function CurvedMarqueeDivider() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="relative overflow-hidden border-y border-[#efe3cf]/12 bg-[#6b1a2c] py-3.5 text-[#efe3cf]">
      <div className="v20-marquee-track items-center gap-8">
        {repeated.map((label, i) => (
          <div key={`${label}-${i}`} className="inline-flex items-center gap-8 whitespace-nowrap">
            <span className="font-caps text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em]">
              {label}
            </span>
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#e09a43]" />
          </div>
        ))}
      </div>
    </div>
  );
}

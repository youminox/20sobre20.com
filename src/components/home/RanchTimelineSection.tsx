const MILESTONES = [
  {
    year: "2015",
    title: "Ganaderos por origen",
    text: "Iniciamos la crianza y selección de ganado Angus y Hereford, aprendiendo que una gran carne nace del cuidado diario, la paciencia y el respeto en cada etapa del animal.",
    image: "/media/ig-02-ganado-angus.webp",
    alt: "Ganado Angus de crianza propia de 20sobre20",
  },
  {
    year: "180+ días",
    title: "Alimentación y trazabilidad",
    text: "Nuestras terneras crecen bajo manejo controlado con dieta balanceada de granos y fibra durante 180 días o más. Cada animal conserva identificación, raza y edad.",
    image: "/media/ig-06-trazabilidad-establo.webp",
    alt: "Trazabilidad en el establo propio de 20sobre20",
  },
  {
    year: "2021",
    title: "Nace 20sobre20 en Punta Hermosa",
    text: "Abrimos las puertas de veinte sobre veinte en el Sur Chico para llevar nuestra historia ganadera directamente a la parrilla y compartirla en mesa.",
    image: "/media/ig-03-equipo-fachada.webp",
    alt: "Equipo de cocina y servicio frente a la fachada de 20sobre20",
  },
  {
    year: "21 días",
    title: "Maduración seca por lote",
    text: "Evaluamos conformación, cobertura de grasa y marmoleo de cada pieza, madurando en seco nuestros cortes nacionales durante 21 días para concentrar sabor y terneza.",
    image: "/media/ig-01-cortes-fuego.webp",
    alt: "Cortes marmoleados madurados listos para la parrilla",
  },
];

export default function RanchTimelineSection() {
  return (
    <section id="historia" className="v20-wood-surface-alt py-16 sm:py-20 text-[#f6ecdc]">
      <div className="wrap">
        <div className="max-w-3xl" data-reveal="">
          <p className="font-caps text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e09a43]">
            Nuestra Historia · Del Establo al Fuego
          </p>
          <h2 className="mt-3 font-editorial text-3xl sm:text-5xl font-medium leading-[1.1] text-[#f6ecdc]">
            De la crianza a la parrilla.
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#d4c2ae]">
            En 20sobre20 la carne no es solo el centro de nuestra cocina: es el vínculo con
            nuestras raíces ganaderas. Conocer el origen de cada animal es el primer estándar de
            excelencia que ves reflejado en cada veta.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {MILESTONES.map((m) => (
            <article
              key={m.year}
              data-reveal=""
              className="v20-card v20-wood-card group overflow-hidden rounded-3xl border"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#2b1a11]">
                <img
                  src={m.image}
                  alt={m.alt}
                  width={640}
                  height={480}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-[#24150e]/88 border border-[#e09a43]/55 px-3 py-1 font-mono text-xs font-bold text-[#f0b45d] backdrop-blur-xs">
                  {m.year}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-editorial text-xl font-medium text-[#f6ecdc]">{m.title}</h3>
                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#cbb8a3]">
                  {m.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

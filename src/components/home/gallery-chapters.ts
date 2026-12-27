export interface GalleryChapter {
  id: number;
  indexLabel: string;
  stage: string;
  year: string;
  title: string;
  subtitle: string;
  description: string;
  highlight: string;
  location: string;
  image: string;
  alt: string;
}

export const GALLERY_CHAPTERS: GalleryChapter[] = [
  {
    id: 0,
    indexLabel: "01",
    stage: "El Origen",
    year: "2015",
    title: "Ganaderos por origen",
    subtitle: "Crianza propia Angus & Hereford",
    description:
      "Iniciamos la crianza y selección de ganado Angus y Hereford en el Perú, aprendiendo que una gran carne nace del cuidado diario, la paciencia y el respeto en cada etapa del animal.",
    highlight: "Lote fundador 061 · Ganadería propia desde 2015",
    location: "Establo propio · Lima Sur",
    image: "/media/ig-02-ganado-angus.webp",
    alt: "Ganado Angus de crianza propia de 20sobre20",
  },
  {
    id: 1,
    indexLabel: "02",
    stage: "El Establo",
    year: "180+ días",
    title: "Alimentación y crianza",
    subtitle: "Dieta balanceada de granos y fibra",
    description:
      "Nuestras terneras crecen bajo manejo controlado con dieta balanceada de granos y fibra durante más de 180 días, logrando una cobertura uniforme y un marmoleo fino y natural.",
    highlight: "Nutrición controlada · 180+ días por lote",
    location: "Corrales 20sobre20",
    image: "/media/ig-06-trazabilidad-establo.webp",
    alt: "Trazabilidad en el establo propio de 20sobre20",
  },
  {
    id: 2,
    indexLabel: "03",
    stage: "Trazabilidad",
    year: "Arete 0572",
    title: "Trazabilidad por ejemplar",
    subtitle: "Identificación desde el campo hasta la mesa",
    description:
      "Cada animal conserva identificación individual como el arete 0572. Registramos raza, edad, manejo y fecha de maduración para garantizar consistencia real en cada plato.",
    highlight: "Registro individual verificable · Arete 0572",
    location: "Sistema de trazabilidad propia",
    image: "/media/ig-08-ganadero-0572.webp",
    alt: "Ganadero junto a ejemplar Angus identificado con arete 0572",
  },
  {
    id: 3,
    indexLabel: "04",
    stage: "Campo Vivo",
    year: "Corrales",
    title: "Bienestar y manejo diario",
    subtitle: "El oficio detrás de cada corte",
    description:
      "Conocer el origen de cada animal es nuestro primer estándar de excelencia. El trato tranquilo en los corrales se traduce directamente en la terneza final de la carne.",
    highlight: "Manejo de bajo estrés · Supervisión diaria",
    location: "Ganadería 20sobre20",
    image: "/media/ig-11-ganadero-corral.webp",
    alt: "Ganadero en el corral junto al ganado Angus de 20sobre20",
  },
  {
    id: 4,
    indexLabel: "05",
    stage: "Genética",
    year: "Bos Taurus",
    title: "Selección Angus & Hereford",
    subtitle: "Crianza especializada en el Perú",
    description:
      "Elegimos genética Bos taurus de líneas Angus y Hereford por su capacidad natural de infiltración intramuscular y su sabor profundo al contacto con brasas vivas.",
    highlight: "Líneas Producción Exclusiva y Angus Reserva",
    location: "Hato propio 20sobre20",
    image: "/media/ig-10-angus-retrato.webp",
    alt: "Retrato de ternera Angus de crianza propia",
  },
  {
    id: 5,
    indexLabel: "06",
    stage: "La Casa",
    year: "2021",
    title: "Nace 20sobre20 en el Sur",
    subtitle: "Nuestro equipo de cocina y sala",
    description:
      "Abrimos las puertas de veinte sobre veinte en Punta Hermosa para llevar nuestra historia ganadera directamente a la parrilla y compartirla en mesa junto a nuestro equipo.",
    highlight: "Km 41.5 Antigua Panamericana Sur · Desde 2021",
    location: "Punta Hermosa, Lima",
    image: "/media/ig-03-equipo-fachada.webp",
    alt: "Equipo de cocina y servicio frente a la fachada de 20sobre20",
  },
  {
    id: 6,
    indexLabel: "07",
    stage: "Dry-Aged",
    year: "21 días",
    title: "Maduración seca por lote",
    subtitle: "Concentración de sabor y textura",
    description:
      "Maduramos en seco nuestros cortes nacionales durante 21 días en cámara controlada, evaporando humedad para intensificar el sabor y suavizar cada fibra antes del sellado.",
    highlight: "Cámara dry-aged · Control de humedad y temperatura",
    location: "Cava de maduración 20sobre20",
    image: "/media/ig-01-cortes-fuego.webp",
    alt: "Cortes marmoleados madurados listos para la parrilla",
  },
  {
    id: 7,
    indexLabel: "08",
    stage: "Marmoleo",
    year: "Exclusiva",
    title: "Veta de Producción Exclusiva",
    subtitle: "Infiltración intramuscular seleccionada",
    description:
      "Solo las piezas con marmoleo fino y cobertura pareja ingresan a nuestra línea Producción Exclusiva, logrando una jugosidad mantequillosa en cada bocado.",
    highlight: "Selección visual corte a corte",
    location: "Taller de selección 20sobre20",
    image: "/media/pe-corte-dsc9960.webp",
    alt: "Corte de carne con marmoleo de Producción Exclusiva 20sobre20",
  },
  {
    id: 8,
    indexLabel: "09",
    stage: "Al Vacío",
    year: "En Casa",
    title: "Selección en madera y vacío",
    subtitle: "De nuestra carnicería a tu parrilla",
    description:
      "Empacamos al vacío cortes seleccionados de nuestra propia ganadería para que puedas encender tu parrilla en casa con el mismo estándar que servimos en el restaurante.",
    highlight: "Disponible en tienda 20sobre20.pe",
    location: "Cortes al vacío · Lima y Sur Chico",
    image: "/media/pe-corte-dsc9918.webp",
    alt: "Selección de cortes Angus en madera y empaque al vacío",
  },
  {
    id: 9,
    indexLabel: "10",
    stage: "Fuego Vivo",
    year: "Al Punto",
    title: "Bife de Chorizo en mesa",
    subtitle: "Costra dorada y centro jugoso",
    description:
      "Sellamos sobre brasas vivas para construir una costra caramelizada y aromática, respetando el término exacto que prefieres: azul, jugoso o término medio.",
    highlight: "400 g · Reposado y cortado al punto",
    location: "Parrilla 20sobre20",
    image: "/media/ig-09-corte-mesa.webp",
    alt: "Bife de Chorizo servido al punto en mesa en 20sobre20",
  },
  {
    id: 10,
    indexLabel: "11",
    stage: "Autoría",
    year: "Cocina",
    title: "Ribeye sobre risotto de setas",
    subtitle: "Fuego de parrilla y cocina de autor",
    description:
      "Combinamos cortes nobles de la casa con guarniciones de autor como nuestro risotto cremoso de setas, logrando equilibrio entre humo de brasa, untuosidad y producto local.",
    highlight: "Uno de los favoritos de @20sobre20.restaurante",
    location: "Cocina 20sobre20 · Punta Hermosa",
    image: "/media/ig-07-ribeye-risotto.webp",
    alt: "Ribeye Angus sobre risotto de setas servido en 20sobre20",
  },
  {
    id: 11,
    indexLabel: "12",
    stage: "El Sur",
    year: "De Noche",
    title: "Cada noche en Punta Hermosa",
    subtitle: "Hospitalidad, cava y brasa frente al mar",
    description:
      "Madera cálida, copas de vino, brasas encendidas y mesas largas en el Sur Chico. Así celebramos cada noche el recorrido completo desde la crianza hasta tu mesa.",
    highlight: "★ 4.7 en Google · C. Isla Ballesta MZ U lote 1",
    location: "Punta Hermosa 15846, Lima",
    image: "/media/ig-12-fachada-noche.webp",
    alt: "Fachada iluminada de noche en 20sobre20 Punta Hermosa",
  },
];

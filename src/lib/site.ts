export const SITE_DOMAIN = "20sobre20.com";
export const SITE_NAME = "20sobre20 · veinte sobre veinte";
export const SITE_URL = "https://20sobre20.com";
export const SITE_TAGLINE =
  "De la crianza a la parrilla · Restaurante de carnes Angus y Hereford en Punta Hermosa y guía experta de parrilla";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const LAUNCH_DATE_ISO = "2026-12-27";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
  domain: SITE_DOMAIN,
  url: SITE_URL,
};

export const RESTAURANT = {
  brandName: "veinte sobre veinte",
  shortBrand: "20sobre20",
  tagline: "El único restaurante en el Perú que produce su propia carne",
  subTagline: "Ganadería • selección • cocina • hospitalidad",
  foundedRanchYear: 2015,
  foundedRestaurantYear: 2021,
  dryAgingDays: 21,
  grainDays: "180+ días",
  breeds: "Angus y Hereford",
  address: "C. Isla Ballesta MZ U lote 1, Punta Hermosa 15846, Lima, Perú",
  referenceLocation: "Punta Hermosa · Km 41.5 Antigua Panamericana Sur",
  plusCode: "M58F+RH Punta Hermosa",
  lat: -12.3329056,
  lng: -76.8260132,
  phoneDisplay: "+51 980 930 321",
  landlineDisplay: "(01) 682-8858",
  whatsappNumber: "51980930321",
  whatsappReserveUrl:
    "https://api.whatsapp.com/send?phone=51980930321&text=%C2%A1Quiero%20realizar%20una%20reserva!%20%F0%9F%8D%B4",
  mapsUrl:
    "https://www.google.com/maps/place/20sobre20.restaurante/@-12.3329056,-76.8260132,17z/",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=C.+Isla+Ballesta+MZ+U+lote+1%2C+Punta+Hermosa+15846&t=m&z=16&output=embed&iwloc=near",
  wazeUrl: "https://waze.com/ul?ll=-12.3329056,-76.8260132&navigate=yes",
  instagramUrl: "https://www.instagram.com/20sobre20.restaurante/",
  instagramHandle: "@20sobre20.restaurante",
  tiktokUrl: "https://www.tiktok.com/@20sobre20.restaurante",
  tiktokHandle: "@20sobre20.restaurante",
  facebookUrl: "https://www.facebook.com/20sobre20.restaurante",
  beaconsUrl: "https://beacons.ai/20sobre20",
  storeUrl: "https://20sobre20.pe/",
  menuPdfUrl:
    "https://drive.google.com/file/d/1S7mC7-qgu1Y3ZbN5mmbnWlxhBBsXw8tm/view?usp=sharing",
  pedidosYaUrl:
    "https://www.pedidosya.com.pe/restaurantes/punta-hermosa/20-sobre-20-62372da9-f747-4975-9b08-d69e9c57703f-menu",
  rappiUrl: "https://www.rappi.com.pe/",
  rating: 4.7,
  reviewCount: 193,
  hours: [
    { days: "Martes a Sábado", time: "12:30 p.m. – 11:00 p.m." },
    { days: "Domingo y Lunes", time: "12:30 p.m. – 9:00 p.m." },
  ],
};

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  badge: string;
  accent: string;
  kind: "transactional" | "informational";
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const CLUSTERS: ClusterMeta[] = [
  // 9 Transactional Clusters (150 articles)
  {
    id: "parrillas-carbon-kamado",
    name: "Parrillas de Carbón y Kamados",
    shortName: "Carbón y Kamados",
    icon: "🔥",
    badge: "Weber Kettle · Master-Touch · Kamado Joe · Akorn · Monolith",
    accent: "#b9803a",
    kind: "transactional",
    description:
      "Análisis y rankings de parrillas de carbón, barbacoas esféricas y hornos cerámicos kamado para sellar cortes gruesos con control real de brasa.",
    seoTitle: "Mejores Parrillas de Carbón y Kamados: Comparativas y Análisis",
    seoDescription:
      "Compara parrillas de carbón Weber Master-Touch, Kettle, Kamado Joe Classic III, Char-Griller Akorn y Monolith con ofertas en Amazon España y USA.",
  },
  {
    id: "parrillas-gas-electricas",
    name: "Parrillas a Gas y Eléctricas",
    shortName: "Gas y Eléctricas",
    icon: "⚡",
    badge: "Weber Spirit · Genesis · Napoleon Rogue · Ninja Foodi · OptiGrill",
    accent: "#a85c32",
    kind: "transactional",
    description:
      "Comparativas de barbacoas a gas de 2 a 4 quemadores, parrillas portátiles de terraza y grills eléctricos sin humo para casa y departamento.",
    seoTitle: "Mejores Parrillas a Gas y Eléctricas para Casa y Terraza",
    seoDescription:
      "Guías de compra de parrillas a gas Weber Spirit, Genesis, Napoleon Rogue, Char-Broil y grills eléctricos Ninja Foodi y Tefal OptiGrill+.",
  },
  {
    id: "ahumadores-pellets",
    name: "Ahumadores y Parrillas de Pellets",
    shortName: "Ahumadores y Pellets",
    icon: "💨",
    badge: "Traeger Pro 575 · Pit Boss · Weber Searwood · Masterbuilt · Ninja Woodfire",
    accent: "#8c4a2f",
    kind: "transactional",
    description:
      "Ahumadores de pellets con control PID, offset tradicionales y parrillas de gravedad para brisket, costillares y cocciones lentas de larga duración.",
    seoTitle: "Mejores Ahumadores y Parrillas de Pellets en Amazon",
    seoDescription:
      "Análisis de Traeger Pro 575, Ironwood, Pit Boss Navigator, Weber Searwood, Masterbuilt Gravity 800 y Ninja Woodfire en Amazon ES y US.",
  },
  {
    id: "sartenes-hierro-fundido",
    name: "Sartenes y Planchas de Hierro Fundido",
    shortName: "Hierro Fundido",
    icon: "🍳",
    badge: "Lodge L10SK3 · Le Creuset · Staub · Skeppshult · Victoria · Blackstone",
    accent: "#7a3b2e",
    kind: "transactional",
    description:
      "Sartenes skillet de hierro colado, grill pans acanalados y planchas planas de alta retención térmica para lograr una costra Maillard impecable.",
    seoTitle: "Mejores Sartenes y Planchas de Hierro Fundido para Carne",
    seoDescription:
      "Compara sartenes de hierro fundido Lodge, Le Creuset, Staub, Victoria, Tramontina y planchas Blackstone para sellar bifes y hamburguesas.",
  },
  {
    id: "cuchillos-tablas",
    name: "Cuchillos para Carne y Tablas de Corte",
    shortName: "Cuchillos y Tablas",
    icon: "🔪",
    badge: "Victorinox Fibrox · Wüsthof · Zwilling · Arcos · Tramontina · John Boos",
    accent: "#6b1a2c",
    kind: "transactional",
    description:
      "Cuchillos chuleteros, trinchadores, deshuesadores y tablas de madera end-grain de arce y teca para cortar sin dañar el filo ni perder jugos.",
    seoTitle: "Mejores Cuchillos para Carne y Tablas de Madera Parrilleras",
    seoDescription:
      "Guía comparativa de cuchillos Victorinox Fibrox, Wüsthof Classic, Zwilling Pro, Arcos, Tramontina y tablas John Boos y Teakhaus.",
  },
  {
    id: "termometros-carne",
    name: "Termómetros para Carne y Control de Cocción",
    shortName: "Termómetros",
    icon: "🌡️",
    badge: "MEATER Pro · ThermoPro TP19H · Thermapen ONE · Inkbird · Weber Connect",
    accent: "#9e532b",
    kind: "transactional",
    description:
      "Termómetros digitales de lectura instantánea y sondas inalámbricas Bluetooth/WiFi para clavar el término azul, jugoso o medio al grado exacto.",
    seoTitle: "Mejores Termómetros para Carne Instantáneos e Inalámbricos",
    seoDescription:
      "Compara MEATER Pro, MEATER Plus, ThermoPro TP19H, Thermapen ONE e Inkbird IBT-4XS para medir temperatura interna en parrilla y horno.",
  },
  {
    id: "sous-vide-vacio",
    name: "Sous Vide y Envasadoras al Vacío",
    shortName: "Sous Vide y Vacío",
    icon: "💧",
    badge: "Anova Precision · Breville Joule · Inkbird · FoodSaver · Cecotec",
    accent: "#5e4b3c",
    kind: "transactional",
    description:
      "Circuladores de inmersión para cocción a baja temperatura y selladoras al vacío para conservar cortes madurados como en carnicería profesional.",
    seoTitle: "Mejores Máquinas Sous Vide y Envasadoras al Vacío para Carne",
    seoDescription:
      "Rankings y comparativas de Anova Precision Cooker, Breville Joule, Inkbird ISV-100W y envasadoras FoodSaver en Amazon ES y USA.",
  },
  {
    id: "accesorios-carbon",
    name: "Accesorios de Parrilla y Carbón Premium",
    shortName: "Accesorios y Carbón",
    icon: "🪵",
    badge: "Weber Rapidfire · OXO · Kingsford · Fogo · Carbón Marabú · Sal Maldon",
    accent: "#8a6a3c",
    kind: "transactional",
    description:
      "Chimeneas de encendido, pinzas largas, guantes ignífugos, cepillos sin cerdas sueltas, carbón de quebracho/marabú y sales en escamas.",
    seoTitle: "Mejores Accesorios de Parrilla y Carbón Vegetal en Amazon",
    seoDescription:
      "Todo el equipamiento esencial para parrilla: chimenea Weber Rapidfire, pinzas OXO, carbón Fogo, Kingsford, marabú y sal Maldon.",
  },
  {
    id: "hamburguesas-en-casa",
    name: "Equipamiento para Hamburguesas y Smash Burgers",
    shortName: "Smash Burgers",
    icon: "🍔",
    badge: "Prensa Smash · Picadora KitchenAid · Planchas · Cuisinart Griddler",
    accent: "#9e3b24",
    kind: "transactional",
    description:
      "Picadoras de carne para moler tus propios cortes Angus, prensas pesadas de acero o hierro y planchas de alta temperatura para smash burgers.",
    seoTitle: "Mejor Equipo para Hamburguesas Artesanales y Smash Burgers",
    seoDescription:
      "Prensas para smash burger, accesorio picador KitchenAid, espátulas rígidas y planchas para hacer hamburguesas de restaurante en casa.",
  },

  // 8 Informational Clusters (170 articles)
  {
    id: "cortes-de-carne",
    name: "Guía de Cortes de Carne",
    shortName: "Cortes de Carne",
    icon: "🥩",
    badge: "Bife de Chorizo · Ribeye · Picaña · Tomahawk · Entraña · T-Bone",
    accent: "#6b1a2c",
    kind: "informational",
    description:
      "Anatomía bovina, diferencias entre cortes de Sudamérica, España y EE. UU., grosor ideal y cómo elegir la pieza perfecta según tu parrilla.",
    seoTitle: "Guía Completa de Cortes de Carne: Picaña, Ribeye, Bife y Tomahawk",
    seoDescription:
      "Aprende a diferenciar cada corte de res: picaña, bife de chorizo, ribeye, entraña, vacío, tomahawk, T-bone y asado de tira.",
  },
  {
    id: "punto-coccion-tecnicas",
    name: "Punto de Cocción y Técnicas de Sellado",
    shortName: "Puntos y Técnicas",
    icon: "🎯",
    badge: "Temperaturas internas · Reverse Sear · Reposo · Reacción Maillard",
    accent: "#b9803a",
    kind: "informational",
    description:
      "Tablas exactas de temperatura interna, sellado inverso, tiempo de reposo, atemperado previo y ciencia detrás de una carne jugosa.",
    seoTitle: "Puntos de Cocción de la Carne, Temperaturas y Técnicas Parrilleras",
    seoDescription:
      "Domina las temperaturas internas exactas, el método reverse sear, el reposo de la carne y el sellado perfecto en sartén o parrilla.",
  },
  {
    id: "maduracion-razas-calidad",
    name: "Maduración, Razas Bovinas y Calidad",
    shortName: "Maduración y Razas",
    icon: "🐄",
    badge: "Dry-Aged 21 días · Angus vs Hereford · Wagyu BMS · USDA Prime",
    accent: "#7a3b2e",
    kind: "informational",
    description:
      "Todo sobre maduración en seco vs húmeda, escala japonesa BMS del Wagyu, clasificación USDA, trazabilidad ganadera y alimentación a grano vs pastura.",
    seoTitle: "Maduración de la Carne, Razas Angus, Hereford y Escala Wagyu BMS",
    seoDescription:
      "Qué es la maduración en seco de 21 días, diferencias entre Angus y Hereford, cómo leer el grado BMS del Wagyu y el marmoleo bovino.",
  },
  {
    id: "fuego-y-parrilla",
    name: "Fuego, Brasas y Mantenimiento de Parrillas",
    shortName: "Fuego y Brasas",
    icon: "🔥",
    badge: "Encendido sin químicos · Zonas de calor · Curar hierro fundido",
    accent: "#a85c32",
    kind: "informational",
    description:
      "Cómo encender carbón sin líquidos inflamables, manejar fuego directo e indirecto, curar sartenes de hierro fundido y mantener tu parrilla impecable.",
    seoTitle: "Cómo Hacer Fuego, Controlar Brasas y Cuidar tu Parrilla",
    seoDescription:
      "Guías prácticas de encendido de carbón, leña vs carbón, manejo de dos zonas de calor y curado de sartenes de hierro fundido.",
  },
  {
    id: "salsas-guarniciones",
    name: "Salsas, Marinados y Guarniciones Parrilleras",
    shortName: "Salsas y Guarniciones",
    icon: "🌿",
    badge: "Chimichurri · Salsa criolla · Papas amarillas · Tacu tacu · Yuca",
    accent: "#5e6b3c",
    kind: "informational",
    description:
      "Recetas y técnicas de chimichurri clásico, mantequillas compuestas, vegetales a la brasa, papas amarillas crujientes y acompañamientos de steakhouse.",
    seoTitle: "Salsas para Carne, Chimichurri y Guarniciones a la Parrilla",
    seoDescription:
      "Prepara el mejor chimichurri, salsa criolla, mantequilla de ajo asado, papas amarillas y vegetales a la parrilla para tus cortes.",
  },
  {
    id: "cocina-peruana-fuego",
    name: "Cocina Peruana de Fuego y Brasas",
    shortName: "Cocina Peruana",
    icon: "🇵🇪",
    badge: "Lomo saltado · Costillar en seco · Anticuchos · Pulpo a la parrilla",
    accent: "#8c2734",
    kind: "informational",
    description:
      "Técnicas del wok flameado, cocina peruana a la brasa, lomo saltado de restaurante, costillar en salsa de seco, anticuchos y carpaccio de ternera.",
    seoTitle: "Cocina Peruana a la Parrilla y al Fuego: Recetas y Secretos",
    seoDescription:
      "Secretos del lomo saltado ahumado, costillar Angus con tacu tacu, anticuchos de corazón, pulpo a la brasa y chaufa al wok.",
  },
  {
    id: "punta-hermosa-sur-chico",
    name: "Punta Hermosa y Gastronomía del Sur Chico",
    shortName: "Punta Hermosa",
    icon: "🌊",
    badge: "Ruta gastronómica km 40–45 · Playas · Planes de verano · Grupos",
    accent: "#2d6a6a",
    kind: "informational",
    description:
      "Guía local de Punta Hermosa y el Sur Chico de Lima: dónde comer carnes a la parrilla, planes de fin de semana, playas y celebraciones frente al mar.",
    seoTitle: "Punta Hermosa y Sur Chico: Guía Gastronómica y Planes de Verano",
    seoDescription:
      "Qué hacer y dónde comer en Punta Hermosa (km 40–45 Antigua Panamericana Sur): mejores parrillas, playas y planes en grupo.",
  },
  {
    id: "maridaje-bebidas",
    name: "Maridaje de Carnes, Vinos y Cervezas",
    shortName: "Maridaje y Bebidas",
    icon: "🍷",
    badge: "Malbec · Cabernet · Cervezas artesanales · Chicha morada · Sin alcohol",
    accent: "#591d2b",
    kind: "informational",
    description:
      "Cómo maridar cortes grasos como Ribeye y Wagyu con tintos de estructura, cervezas tostadas, chicha morada y bebidas frescas para días de brasa.",
    seoTitle: "Maridaje de Carnes a la Parrilla: Vinos, Cervezas y Bebidas",
    seoDescription:
      "Descubre qué vino, cerveza o bebida natural combina mejor con bife de chorizo, picaña, tomahawk, wagyu y parrillas peruanas.",
  },
];

export const TRANSACTIONAL_CLUSTERS = CLUSTERS.filter((c) => c.kind === "transactional");
export const INFORMATIONAL_CLUSTERS = CLUSTERS.filter((c) => c.kind === "informational");

export function getClusterById(id: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.id === id);
}

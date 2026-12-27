export interface MenuItem {
  id: string;
  name: string;
  weight?: string;
  price: number;
  priceDisplay: string;
  description?: string;
  badge?: string;
  section: string;
}

export interface MenuSection {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  note?: string;
  items: MenuItem[];
}

export const MENU_SECTIONS: MenuSection[] = [
  {
    id: "produccion-exclusiva",
    eyebrow: "Nuestra Ganadería",
    title: "Producción Exclusiva",
    subtitle:
      "Nuestra selección más limitada: solo las piezas con mayor nivel de marmoleo alcanzan esta categoría. Origen propio · Trazabilidad por lote · Maduración seca 21 días.",
    note: "Incluye una guarnición: papas amarillas fritas o ensalada de la casa.",
    items: [
      {
        id: "pe-bife-chorizo",
        name: "Bife de Chorizo",
        weight: "400 g",
        price: 158,
        priceDisplay: "S/158",
        description: "Nuestro corte insignia: equilibrio entre marmoleo, jugosidad y profundidad.",
        badge: "Producción Exclusiva · 21 días",
        section: "Producción Exclusiva",
      },
      {
        id: "pe-ribeye",
        name: "Ribeye",
        weight: "400 g",
        price: 158,
        priceDisplay: "S/158",
        description: "Intensidad y carácter. Uno de los cortes más expresivos de nuestra producción.",
        badge: "Producción Exclusiva · 21 días",
        section: "Producción Exclusiva",
      },
      {
        id: "pe-picana",
        name: "Picaña",
        weight: "400 g",
        price: 158,
        priceDisplay: "S/158",
        description: "Textura tierna, cobertura de grasa y sabor concentrado.",
        badge: "Producción Exclusiva · 21 días",
        section: "Producción Exclusiva",
      },
      {
        id: "pe-tomahawk",
        name: "Tomahawk",
        weight: "1 kg",
        price: 420,
        priceDisplay: "S/420",
        description: "Imponente por naturaleza. Una experiencia diseñada para compartir.",
        badge: "Para compartir · 1 kg",
        section: "Producción Exclusiva",
      },
      {
        id: "pe-tbone",
        name: "T-Bone",
        weight: "800 g",
        price: 290,
        priceDisplay: "S/290",
        description: "Dos expresiones en una pieza: intensidad de bife y suavidad de lomo.",
        badge: "Para compartir · 800 g",
        section: "Producción Exclusiva",
      },
    ],
  },
  {
    id: "angus-reserva",
    eyebrow: "Nuestra Ganadería",
    title: "Angus Reserva",
    subtitle:
      "Cortes de nuestra producción con marmoleo equilibrado, trazabilidad por lote y 21 días de maduración seca.",
    note: "Incluye una guarnición: papas amarillas fritas o ensalada de la casa.",
    items: [
      {
        id: "ar-bife-chorizo",
        name: "Bife de Chorizo Angus Reserva",
        weight: "400 g",
        price: 148,
        priceDisplay: "S/148",
        description: "Marmoleo equilibrado, origen propio y 21 días de maduración seca.",
        badge: "Angus Reserva",
        section: "Angus Reserva",
      },
      {
        id: "ar-ribeye",
        name: "Ribeye Angus Reserva",
        weight: "400 g",
        price: 148,
        priceDisplay: "S/148",
        description: "Jugoso y aromático, sellado sobre brasa viva.",
        badge: "Angus Reserva",
        section: "Angus Reserva",
      },
      {
        id: "ar-picana",
        name: "Picaña Angus Reserva",
        weight: "400 g",
        price: 148,
        priceDisplay: "S/148",
        description: "Tapa de grasa dorada y centro sumamente tierno.",
        badge: "Angus Reserva",
        section: "Angus Reserva",
      },
      {
        id: "ar-entrana",
        name: "Entraña Angus Reserva",
        weight: "400 g",
        price: 148,
        priceDisplay: "S/148",
        description: "Corte de fibras largas y sabor cárnico pronunciado.",
        badge: "Angus Reserva",
        section: "Angus Reserva",
      },
      {
        id: "ar-asado-tira",
        name: "Asado de Tira Angus Reserva",
        weight: "400 g",
        price: 148,
        priceDisplay: "S/148",
        description: "Costilla transversal de nuestra ganadería con sabor profundo junto al hueso.",
        badge: "Angus Reserva",
        section: "Angus Reserva",
      },
    ],
  },
  {
    id: "usda-prime-wagyu",
    eyebrow: "Selección Internacional",
    title: "USDA Prime & Wagyu",
    subtitle:
      "La categoría más alta de la clasificación americana y una de las expresiones más exclusivas de la ganadería mundial.",
    note: "Incluye una guarnición: papas amarillas fritas o ensalada de la casa.",
    items: [
      {
        id: "wagyu-bife",
        name: "Bife de Chorizo Wagyu (BMS 8-9)",
        weight: "400 g",
        price: 420,
        priceDisplay: "S/420",
        description:
          "Extraordinario marmoleo BMS 8-9 y una textura mantecosa incomparable.",
        badge: "Wagyu BMS 8-9",
        section: "USDA Prime & Wagyu",
      },
      {
        id: "prime-ribeye",
        name: "Ribeye USDA Prime",
        weight: "400 g",
        price: 248,
        priceDisplay: "S/248",
        description: "Mayor marmoleo e intensidad de la clasificación USDA Prime.",
        badge: "USDA Prime",
        section: "USDA Prime & Wagyu",
      },
      {
        id: "prime-picana",
        name: "Picaña USDA Prime",
        weight: "400 g",
        price: 178,
        priceDisplay: "S/178",
        description: "Cobertura de grasa y sabor profundo.",
        badge: "USDA Prime",
        section: "USDA Prime & Wagyu",
      },
      {
        id: "prime-entrana",
        name: "Entraña USDA Prime",
        weight: "400 g",
        price: 248,
        priceDisplay: "S/248",
        description: "Textura firme y carácter marcado a la brasa.",
        badge: "USDA Prime",
        section: "USDA Prime & Wagyu",
      },
    ],
  },
  {
    id: "entradas-parrilla",
    eyebrow: "Cocina 20sobre20 · Del fuego a la mesa",
    title: "Entradas de la Parrilla",
    items: [
      {
        id: "ent-chorizos",
        name: "Chorizos Artesanales",
        price: 38,
        priceDisplay: "S/38",
        description: "Dos unidades a elección: 20sobre20 o parrillero.",
        section: "Entradas de la Parrilla",
      },
      {
        id: "ent-morcilla",
        name: "Morcilla Artesanal",
        price: 48,
        priceDisplay: "S/48",
        description: "Tradición y técnica en equilibrio.",
        section: "Entradas de la Parrilla",
      },
      {
        id: "ent-carpaccio",
        name: "Carpaccio de Ternera Angus",
        price: 68,
        priceDisplay: "S/68",
        description: "Finas láminas de ternera Angus y condimentos de la casa.",
        badge: "Ternera Angus",
        section: "Entradas de la Parrilla",
      },
      {
        id: "ent-enrollados",
        name: "Enrollados 20sobre20",
        price: 45,
        priceDisplay: "S/45",
        description: "Cinco unidades rellenas con cuadril de ternera en salsa.",
        section: "Entradas de la Parrilla",
      },
      {
        id: "ent-pulpo",
        name: "Pulpo a la Parrilla",
        price: 72,
        priceDisplay: "S/72",
        description: "Textura delicada y sabor realzado por el fuego.",
        section: "Entradas de la Parrilla",
      },
      {
        id: "ent-portobellos",
        name: "Portobellos a la Parrilla",
        price: 42,
        priceDisplay: "S/42",
        description: "Marinados en la casa y terminados a la parrilla.",
        section: "Entradas de la Parrilla",
      },
      {
        id: "ent-vegetales",
        name: "Vegetales a la Parrilla",
        price: 42,
        priceDisplay: "S/42",
        description:
          "Selección de vegetales de la huerta (portobellos, zucchini, pimiento, cebolla blanca y espárragos).",
        section: "Entradas de la Parrilla",
      },
    ],
  },
  {
    id: "platos-casa",
    eyebrow: "Cocina 20sobre20 · Del fuego a la mesa",
    title: "Platos de la Casa",
    items: [
      {
        id: "pc-pepper-steak",
        name: "Pepper Steak",
        price: 98,
        priceDisplay: "S/98",
        description: "Lomo a la pimienta, espárragos, papas panaderas y tocino.",
        badge: "Ternera Angus",
        section: "Platos de la Casa",
      },
      {
        id: "pc-ribeye-risotto",
        name: "Ribeye con Risotto de Setas",
        price: 110,
        priceDisplay: "S/110",
        description: "Carne de nuestra ganadería y risotto cremoso de setas.",
        badge: "Ternera Angus",
        section: "Platos de la Casa",
      },
      {
        id: "pc-costillar",
        name: "Costillar Angus 20sobre20",
        price: 92,
        priceDisplay: "S/92",
        description: "Costillar de nuestra ganadería, cocción lenta, salsa de seco y tacu tacu.",
        badge: "Ternera Angus",
        section: "Platos de la Casa",
      },
      {
        id: "pc-lomo-saltado",
        name: "Lomo Saltado",
        price: 74,
        priceDisplay: "S/74",
        description:
          "Lomo fino de ternera, cebolla, tomate, ají amarillo, arroz con choclo y papas amarillas.",
        badge: "Ternera Angus",
        section: "Platos de la Casa",
      },
      {
        id: "pc-fettuccine",
        name: "Fettuccine en Salsa de Hongos",
        price: 52,
        priceDisplay: "S/52",
        description:
          "Bechamel de setas, portobellos, pangrattato, Parmigiano Reggiano DOP y aceite de trufa.",
        section: "Platos de la Casa",
      },
    ],
  },
  {
    id: "otras-expresiones",
    eyebrow: "Para todos en la mesa",
    title: "Hamburguesas de Origen y Más Allá de la Carne",
    items: [
      {
        id: "ham-ganadera",
        name: "Hamburguesa Ganadera",
        price: 48,
        priceDisplay: "S/48",
        description: "Carne Angus de nuestra ganadería y mermelada de tocino.",
        badge: "Ternera Angus",
        section: "Hamburguesas de Origen",
      },
      {
        id: "ham-20sobre20",
        name: "Hamburguesa 20sobre20",
        price: 48,
        priceDisplay: "S/48",
        description: "Carne Angus, queso cheddar, palta, plátano frito y aros de cebolla.",
        badge: "Ternera Angus",
        section: "Hamburguesas de Origen",
      },
      {
        id: "ham-cheeseburger",
        name: "Cheeseburger",
        price: 42,
        priceDisplay: "S/42",
        description: "Carne Angus, queso cheddar y salsa de la casa.",
        badge: "Ternera Angus",
        section: "Hamburguesas de Origen",
      },
      {
        id: "mas-salmon",
        name: "Salmón a la Parrilla",
        price: 72,
        priceDisplay: "S/72",
        description: "Filete de salmón con limón, papas amarillas fritas o ensalada.",
        section: "Más allá de la carne",
      },
      {
        id: "mas-pollo",
        name: "Pollo a la Parrilla",
        price: 48,
        priceDisplay: "S/48",
        description: "Filete de pierna sazonado en casa, con papas amarillas o ensalada.",
        section: "Más allá de la carne",
      },
      {
        id: "mas-chaufa",
        name: "Chaufa 20sobre20",
        price: 56,
        priceDisplay: "S/56",
        description: "Arroz al wok, chicharrón de pollo, glaseado coreano, plátano y ajonjolí.",
        section: "Más allá de la carne",
      },
    ],
  },
  {
    id: "acompanamientos",
    eyebrow: "Para compartir",
    title: "Acompañamientos",
    items: [
      { id: "ac-ensalada", name: "Ensalada de la casa", price: 25, priceDisplay: "S/25", section: "Acompañamientos" },
      { id: "ac-pure-yuca", name: "Puré artesanal de yuca", price: 18, priceDisplay: "S/18", section: "Acompañamientos" },
      { id: "ac-papas", name: "Papas amarillas fritas", price: 16, priceDisplay: "S/16", section: "Acompañamientos" },
      { id: "ac-camotes", name: "Camotes fritos", price: 16, priceDisplay: "S/16", section: "Acompañamientos" },
      { id: "ac-palta", name: "Palta Hass o fuerte", price: 14, priceDisplay: "S/14", section: "Acompañamientos" },
      { id: "ac-arroz", name: "Arroz con choclo", price: 12, priceDisplay: "S/12", section: "Acompañamientos" },
      { id: "ac-pan", name: "Pan de masa madre", price: 12, priceDisplay: "S/12", section: "Acompañamientos" },
    ],
  },
  {
    id: "postres",
    eyebrow: "El Cierre",
    title: "Postres",
    items: [
      {
        id: "pos-crocante",
        name: "Crocante de Manzana",
        price: 28,
        priceDisplay: "S/28",
        description: "Manzanas asadas en caramelo, canela y pisco, base de pie, helado de vainilla y caramelo salado.",
        section: "Postres",
      },
      {
        id: "pos-cheesecake",
        name: "Cheesecake de Frutos Rojos",
        price: 32,
        priceDisplay: "S/32",
        description: "Tarta de queso crema, base de galleta y mermelada de frutos rojos.",
        section: "Postres",
      },
      {
        id: "pos-creme",
        name: "Crème Brûlée de Arroz con Leche",
        price: 32,
        priceDisplay: "S/32",
        description: "Arroz con leche, caramelo flameado, helado de vainilla, tulipas de canela y caramelo salado.",
        section: "Postres",
      },
      {
        id: "pos-cannoli",
        name: "Cannoli de Maracuyá y Pistacho",
        price: 32,
        priceDisplay: "S/32",
        description: "Cannoli horneado, mousse de maracuyá, pistachos tostados y coulis de frutos rojos.",
        section: "Postres",
      },
      {
        id: "pos-brownie",
        name: "Brownie de Chocolate",
        price: 20,
        priceDisplay: "S/20",
        description: "Brownie tibio, helado de vainilla y pecanas garrapiñadas.",
        section: "Postres",
      },
    ],
  },
  {
    id: "bebidas",
    eyebrow: "Para acompañar la experiencia",
    title: "Bebidas, Cervezas y Café",
    items: [
      { id: "beb-cusquena", name: "Cerveza Cusqueña", price: 14, priceDisplay: "S/14", section: "Cervezas" },
      { id: "beb-pilsen", name: "Cerveza Pilsen", price: 14, priceDisplay: "S/14", section: "Cervezas" },
      { id: "beb-corona", name: "Cerveza Corona", price: 16, priceDisplay: "S/16", section: "Cervezas" },
      { id: "beb-stella", name: "Cerveza Stella Artois", price: 16, priceDisplay: "S/16", section: "Cervezas" },
      { id: "beb-mahou", name: "Mahou 5 Estrellas / Sin Alcohol", price: 22, priceDisplay: "S/22", section: "Cervezas" },
      { id: "beb-artesanal", name: "Cerveza Artesanal", price: 28, priceDisplay: "S/28", section: "Cervezas" },
      { id: "beb-chicha", name: "Chicha morada (frozen +S/2)", price: 14, priceDisplay: "S/14", section: "Bebidas naturales" },
      { id: "beb-limonada", name: "Limonada / Limonada con kion (frozen +S/2)", price: 12, priceDisplay: "S/12", section: "Bebidas naturales" },
      { id: "beb-maracuya", name: "Jugo de maracuyá o naranja", price: 14, priceDisplay: "S/14", section: "Bebidas naturales" },
      { id: "beb-pina", name: "Jugo de piña", price: 16, priceDisplay: "S/16", section: "Bebidas naturales" },
      { id: "beb-gaseosas", name: "Inca Kola / Coca-Cola (normal o Zero)", price: 9, priceDisplay: "S/9", section: "Gaseosas y aguas" },
      { id: "beb-pellegrino", name: "S.Pellegrino / Acqua Panna 505 ml", price: 19, priceDisplay: "S/19", section: "Gaseosas y aguas" },
      { id: "beb-andea", name: "Agua Andea con gas / sin gas", price: 13, priceDisplay: "S/13", section: "Gaseosas y aguas" },
      { id: "beb-cafe", name: "Espresso (S/9) · Americano/Cortado (S/10) · Doble/Cappuccino (S/12)", price: 10, priceDisplay: "S/9–S/12", section: "Café e infusiones" },
      { id: "beb-infusiones", name: "Infusiones: Anís, Hierba luisa, Manzanilla o Hierba luisa con kion", price: 9, priceDisplay: "S/9", section: "Café e infusiones" },
    ],
  },
];

export interface HeroSkilletSlide {
  id: string;
  tabLabel: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  weight: string;
  price: string;
  image: string;
  imageAlt: string;
  imagePositionClass?: string;
  optionsLabel: string;
  options: string[];
  badge: string;
  aiPrompt: string;
}

export const HERO_SKILLET_SLIDES: HeroSkilletSlide[] = [
  {
    id: "produccion-exclusiva",
    tabLabel: "PRODUCCIÓN EXCLUSIVA",
    titleLine1: "Bife de",
    titleLine2: "Chorizo",
    description:
      "Ganadería propia Angus y Hereford. Maduración seca 21 días. Trazabilidad por lote.",
    weight: "400 g · Incluye papas amarillas o ensalada",
    price: "S/158",
    image: "/media/ig-09-corte-mesa.webp",
    imageAlt: "Bife de Chorizo Producción Exclusiva sellado a la brasa en 20sobre20 Punta Hermosa",
    imagePositionClass: "scale-[1.36] object-[52%_58%]",
    optionsLabel: "Término preferido",
    options: ["Término Azul", "Jugoso", "Término Medio"],
    badge: "Corte Insignia · 21 días dry-aged",
    aiPrompt: "Recomiéndame el mejor término y acompañamientos para el Bife de Chorizo Producción Exclusiva de 400 g.",
  },
  {
    id: "angus-reserva",
    tabLabel: "ANGUS RESERVA",
    titleLine1: "Ribeye con",
    titleLine2: "Risotto",
    description:
      "Marmoleo equilibrado de nuestra propia crianza sobre risotto cremoso de setas y jugo de brasa.",
    weight: "Plato de la casa · Ternera Angus",
    price: "S/110",
    image: "/media/ig-07-ribeye-risotto.webp",
    imageAlt: "Ribeye Angus con risotto cremoso de setas y reducción de carne en 20sobre20",
    imagePositionClass: "scale-[1.18] object-[50%_62%]",
    optionsLabel: "Selección Angus",
    options: ["Ribeye Risotto", "Asado de Tira", "Picaña Reserva"],
    badge: "Ganado propio desde 2015",
    aiPrompt: "¿Qué diferencia hay entre Producción Exclusiva y Angus Reserva en la carta de 20sobre20?",
  },
  {
    id: "wagyu-bms",
    tabLabel: "WAGYU BMS 8-9",
    titleLine1: "Bife Wagyu",
    titleLine2: "BMS 8-9",
    description:
      "Infiltración extraordinaria grado BMS 8-9. Textura mantecosa sellada a fuego vivo en hierro fundido.",
    weight: "400 g · Selección más exclusiva de la carta",
    price: "S/420",
    image: "/media/pe-corte-dsc9960.webp",
    imageAlt: "Corte Wagyu y Ribeye de altísimo marmoleo de 20sobre20",
    imagePositionClass: "scale-[1.12] object-center",
    optionsLabel: "Acompañamiento",
    options: ["Papas amarillas", "Ensalada casa", "Puré de yuca"],
    badge: "Grado BMS 8-9 · Edición limitada",
    aiPrompt: "Cuéntame sobre el Bife de Chorizo Wagyu BMS 8-9 y el Tomahawk de 1 kg para compartir.",
  },
];

export interface OrbitalMenuDish {
  id: string;
  rankLabel: string;
  serifWord: string;
  boldWord: string;
  fullName: string;
  weight: string;
  price: string;
  rating: string;
  chefNote: string;
  category: string;
  overview: string;
  ingredients: string[];
  image: string;
  imageAlt: string;
  thumbLabel: string;
  likes: number;
  aiPrompt: string;
}

export const ORBITAL_MENU_DISHES: OrbitalMenuDish[] = [
  {
    id: "bife-chorizo",
    rankLabel: "#1 Corte insignia",
    serifWord: "Bife de",
    boldWord: "CHORIZO",
    fullName: "Bife de Chorizo Producción Exclusiva",
    weight: "400 g",
    price: "S/158",
    rating: "4.9",
    chefNote: "Ganadería 20sobre20 · 21 días dry-aged",
    category: "Producción Exclusiva",
    overview:
      "Equilibrio perfecto entre marmoleo, jugosidad y profundidad de sabor. Terneras Angus y Hereford criadas 180+ días con dieta balanceada de granos y fibra.",
    ingredients: [
      "400 g de Bife de Chorizo madurado en seco 21 días",
      "Sellado sobre brasa de carbón vegetal y sal en escamas",
      "Guarnición a elección: papas amarillas fritas o ensalada de la casa",
      "Trazabilidad individual por lote desde nuestro establo",
    ],
    image: "/media/ig-09-corte-mesa.webp",
    imageAlt: "Bife de Chorizo Producción Exclusiva 400 g",
    thumbLabel: "Bife Chorizo",
    likes: 248,
    aiPrompt: "Quiero saber más del Bife de Chorizo Producción Exclusiva y reservar mesa para probarlo.",
  },
  {
    id: "tomahawk-1kg",
    rankLabel: "#2 Para compartir",
    serifWord: "Corte",
    boldWord: "TOMAHAWK",
    fullName: "Tomahawk Producción Exclusiva",
    weight: "1 kg",
    price: "S/420",
    rating: "5.0",
    chefNote: "Pieza con hueso largo · Ideal 2 a 3 personas",
    category: "Producción Exclusiva",
    overview:
      "Imponente por naturaleza. Costilla larga con ojo de bife de máximo marmoleo, dorada a fuego alto y terminada al punto exacto en el corazón de la mesa.",
    ingredients: [
      "1 kg de Tomahawk de ternera Angus propia madurada 21 días",
      "Costra caramelizada a fuego vivo y centro rosado jugoso",
      "Incluye papas amarillas fritas o ensalada de la casa",
      "Recomendado compartir entre 2 o 3 comensales con entradas",
    ],
    image: "/media/ig-01-cortes-fuego.webp",
    imageAlt: "Cortes gruesos marmoleados frente a la parrilla de carbón 20sobre20",
    thumbLabel: "Tomahawk 1kg",
    likes: 312,
    aiPrompt: "¿Para cuántas personas alcanza el Tomahawk de 1 kg y qué entradas recomiendas pedir antes?",
  },
  {
    id: "wagyu-bms",
    rankLabel: "#3 Máximo marmoleo",
    serifWord: "Bife",
    boldWord: "WAGYU",
    fullName: "Bife de Chorizo Wagyu BMS 8-9",
    weight: "400 g",
    price: "S/420",
    rating: "4.9",
    chefNote: "Escala BMS 8-9 · Textura mantecosa",
    category: "Wagyu",
    overview:
      "Una de las expresiones más exclusivas de la ganadería mundial. Su grasa intramuscular se funde a baja temperatura liberando un aroma dulce y persistente.",
    ingredients: [
      "400 g de Bife de Chorizo Wagyu certificado grado BMS 8-9",
      "Sellado breve a alta temperatura para respetar su grasa intramuscular",
      "Sal en escamas al salir del fuego",
      "Incluye papas amarillas fritas o ensalada de la casa",
    ],
    image: "/media/pe-corte-dsc9960.webp",
    imageAlt: "Detalle de marmoleo intenso en corte Wagyu y Ribeye premium",
    thumbLabel: "Wagyu BMS 8-9",
    likes: 194,
    aiPrompt: "¿Qué significa BMS 8-9 en el Bife de Chorizo Wagyu y en qué término conviene pedirlo?",
  },
  {
    id: "ribeye-risotto",
    rankLabel: "#4 Plato de la casa",
    serifWord: "Ribeye &",
    boldWord: "RISOTTO",
    fullName: "Ribeye con Risotto de Setas",
    weight: "Ternera Angus",
    price: "S/110",
    rating: "4.8",
    chefNote: "Cocina 20sobre20 · Del fuego a la mesa",
    category: "Platos de la Casa",
    overview:
      "Láminas jugosas de Ribeye de nuestra propia ganadería servidas sobre un risotto cremoso de setas, terminado en mesa con reducción tibia de sus propios jugos.",
    ingredients: [
      "Ribeye de ternera Angus a la parrilla laminado al punto",
      "Risotto cremoso de hongos y setas seleccionadas",
      "Reducción intensa de carne servida en mesa",
      "Brotes frescos y toque de queso estacionado",
    ],
    image: "/media/ig-07-ribeye-risotto.webp",
    imageAlt: "Ribeye con Risotto de Setas servido con reducción en 20sobre20",
    thumbLabel: "Ribeye Risotto",
    likes: 229,
    aiPrompt: "Cuéntame sobre el Ribeye con Risotto de Setas y el Costillar Angus 20sobre20.",
  },
  {
    id: "asado-costillar",
    rankLabel: "#5 Tradición y fuego",
    serifWord: "Costillar",
    boldWord: "ANGUS",
    fullName: "Costillar Angus 20sobre20 & Asado de Tira",
    weight: "Cocción lenta / 400 g",
    price: "S/92",
    rating: "4.8",
    chefNote: "Cocción lenta en salsa de seco y tacu tacu",
    category: "Platos de la Casa",
    overview:
      "Costillar de nuestra ganadería braseado a fuego lento hasta deshacerse, bañado en salsa de seco criollo y acompañado de tacu tacu dorado al sartén.",
    ingredients: [
      "Costillar de ternera Angus de crianza propia en cocción prolongada",
      "Salsa artesanal de seco con culantro y chicha de jora",
      "Tacu tacu crujiente por fuera y cremoso por dentro",
      "También disponible Asado de Tira Angus Reserva 400 g a la brasa (S/148)",
    ],
    image: "/media/pe-plato-wa5.webp",
    imageAlt: "Costillar y Asado de Tira Angus de la ganadería propia de 20sobre20",
    thumbLabel: "Costillar Angus",
    likes: 186,
    aiPrompt: "¿Qué platos peruanos de cocina de fuego tienen en 20sobre20 como el Costillar Angus y el Lomo Saltado?",
  },
];

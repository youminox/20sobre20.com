#!/usr/bin/env node
/**
 * Builds the master anti-cannibalization SEO plan (320 articles: 150 TX + 170 INFO)
 * for 20sobre20.com with 64 Day-1 indexed (20%) + 256 ISR Vault (80%, 20%/month drip).
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const LAUNCH_DATE = "2026-12-27";

// =========================================================================
// 150 TRANSACTIONAL ARTICLES ACROSS 9 CLUSTERS (real Amazon ES/US models)
// =========================================================================
const TX_SPECS = [
  // T1: parrillas-carbon-kamado (22)
  ["parrillas-carbon-kamado", "top-ranking", "mejores-parrillas-de-carbon", "mejores parrillas de carbón", "Mejores Parrillas de Carbón Calidad-Precio en Amazon", ["Weber Master-Touch GBS E-5750", "Weber Original Kettle E-5730", "Napoleon PRO22K-LEG", "Tepro Toronto Click"], true, "Matte black porcelain charcoal kettle grill glowing with bright orange hardwood embers and a seared ribeye steak on stainless grates in a twilight wooden patio"],
  ["parrillas-carbon-kamado", "product-type", "mejores-kamados-ceramicos", "mejores kamados cerámicos", "Mejores Kamados Cerámicos para Asar y Ahumar", ["Kamado Joe Classic III", "Kamado Joe Joe Jr.", "Monolith Classic Pro 2.0", "Char-Griller Akorn"], true, "Glossy crimson ceramic kamado egg grill open with white oak smoke curling around thick marbled beef cuts on a sunlit stone terrace"],
  ["parrillas-carbon-kamado", "single-product", "weber-master-touch-gbs-e-5750-analisis", "weber master touch gbs e-5750", "Weber Master-Touch GBS E-5750: Análisis y Opiniones", ["Weber Master-Touch GBS E-5750", "Weber Original Kettle E-5730", "Napoleon PRO22K-LEG"], true, "Close-up editorial photograph of a 57cm round charcoal kettle barbecue with hinged stainless grate, ash catcher and sear grate over glowing coals in golden afternoon light"],
  ["parrillas-carbon-kamado", "single-product", "kamado-joe-classic-iii-analisis", "kamado joe classic iii", "Kamado Joe Classic III: Análisis, Especificaciones y Pros", ["Kamado Joe Classic III", "Monolith Classic Pro 2.0", "Big Green Egg Large"], true, "Three-quarter studio-natural outdoor photograph of a heavy ribbed ceramic kamado smoker with multi-tier stainless cooking racks and deflector plates on a limestone deck"],
  ["parrillas-carbon-kamado", "vs-comparison", "weber-kettle-vs-kamado-joe-comparativa", "weber kettle vs kamado joe", "Weber Kettle vs Kamado Joe: Comparativa y Cuál Comprar", ["Weber Master-Touch GBS E-5750", "Kamado Joe Classic II", "Kamado Joe Classic III"], true, "Side-by-side backyard culinary comparison showing a classic black enamel charcoal kettle next to a red ceramic kamado grill with warm firelight"],
  ["parrillas-carbon-kamado", "single-product", "weber-original-kettle-e-5730-analisis", "weber original kettle e-5730", "Weber Original Kettle E-5730: Análisis y Opiniones Reales", ["Weber Original Kettle E-5730", "Weber Compact Kettle 57", "Weber Master-Touch E-5750"], false, null],
  ["parrillas-carbon-kamado", "single-product", "weber-performer-deluxe-gbs-analisis", "weber performer deluxe gbs", "Weber Performer Deluxe GBS: Análisis con Mesa y Encendido", ["Weber Performer Deluxe GBS", "Weber Master-Touch GBS E-5750", "Napoleon PRO22K-CART"], false, null],
  ["parrillas-carbon-kamado", "single-product", "weber-smokey-joe-premium-analisis", "weber smokey joe premium", "Weber Smokey Joe Premium 37 cm: Análisis y Uso Portátil", ["Weber Smokey Joe Premium", "Weber Go-Anywhere Carbón", "Kamado Joe Joe Jr."], false, null],
  ["parrillas-carbon-kamado", "single-product", "weber-go-anywhere-carbon-analisis", "weber go anywhere carbón", "Weber Go-Anywhere de Carbón: Análisis para Camping y Playa", ["Weber Go-Anywhere Carbón", "Weber Smokey Joe Premium", "LotusGrill Clásica"], false, null],
  ["parrillas-carbon-kamado", "single-product", "kamado-joe-joe-jr-analisis", "kamado joe joe jr", "Kamado Joe Joe Jr.: Análisis del Kamado Portátil Cerámico", ["Kamado Joe Joe Jr.", "Kamado Joe Classic II", "Char-Griller Akorn Auto-Kamado"], false, null],
  ["parrillas-carbon-kamado", "single-product", "char-griller-akorn-kamado-analisis", "char griller akorn kamado", "Char-Griller Akorn Kamado de Acero: Análisis y Opiniones", ["Char-Griller Akorn", "Kamado Joe Classic II", "Weber Summit Kamado"], false, null],
  ["parrillas-carbon-kamado", "single-product", "monolith-classic-pro-analisis", "monolith classic pro", "Monolith Classic Pro 2.0: Análisis del Kamado Alemán", ["Monolith Classic Pro 2.0", "Kamado Joe Classic III", "Bastard Urban Large"], false, null],
  ["parrillas-carbon-kamado", "single-product", "napoleon-pro22k-leg-analisis", "napoleon pro22k leg", "Napoleon PRO22K-LEG: Análisis con Parrilla de Hierro Fundido", ["Napoleon PRO22K-LEG", "Weber Master-Touch GBS E-5750", "Weber Performer"], false, null],
  ["parrillas-carbon-kamado", "single-product", "tepro-toronto-click-analisis", "tepro toronto click", "Tepro Toronto Click: Análisis de la Barbacoa con Manivela", ["Tepro Toronto Click", "Activa Angular", "Landmann Black Taurus 660"], false, null],
  ["parrillas-carbon-kamado", "brand", "mejores-parrillas-weber-carbon", "parrillas weber de carbón", "Parrillas Weber de Carbón: Guía de Gamas y Cuál Elegir", ["Weber Original Kettle E-5730", "Weber Master-Touch GBS E-5750", "Weber Performer Deluxe", "Weber Summit Kamado"], false, null],
  ["parrillas-carbon-kamado", "brand", "mejores-kamados-kamado-joe", "kamado joe modelos", "Kamado Joe: Comparativa de Modelos Classic, Big Joe y Jr.", ["Kamado Joe Joe Jr.", "Kamado Joe Classic II", "Kamado Joe Classic III", "Kamado Joe Big Joe III"], false, null],
  ["parrillas-carbon-kamado", "brand", "barbacoas-barbecook-carbon-modelos", "barbacoas barbecook carbón", "Barbacoas Barbecook de Carbón: Modelos y Sistema QuickStart", ["Barbecook Loewy 50", "Barbecook Major", "Barbecook Kamal 53"], false, null],
  ["parrillas-carbon-kamado", "product-type", "parrillas-carbon-portatiles-camping", "parrillas de carbón portátiles", "Mejores Parrillas de Carbón Portátiles para Playa y Camping", ["Weber Go-Anywhere Carbón", "Weber Smokey Joe Premium", "LotusGrill Clásica", "UCO Flatpack"], false, null],
  ["parrillas-carbon-kamado", "product-type", "parrillas-carbon-con-manivela-regulable", "parrillas de carbón con manivela", "Mejores Parrillas de Carbón con Altura Regulable y Manivela", ["Tepro Toronto Click", "Landmann Black Taurus 660", "Char-Griller Super Pro", "Imex El Zorro"], false, null],
  ["parrillas-carbon-kamado", "product-type", "parrillas-carbon-baratas-menos-200", "parrillas de carbón baratas", "Mejores Parrillas de Carbón por Menos de 200 € / $", ["Tepro Toronto Click", "Weber Compact Kettle 47", "Barbecook Loewy 45", "Char-Griller Akorn Jr."], false, null],
  ["parrillas-carbon-kamado", "vs-comparison", "weber-master-touch-vs-napoleon-pro22k", "weber master touch vs napoleon pro22k", "Weber Master-Touch vs Napoleon PRO22K: Duelo en 57 cm", ["Weber Master-Touch GBS E-5750", "Napoleon PRO22K-LEG"], false, null],
  ["parrillas-carbon-kamado", "vs-comparison", "char-griller-akorn-vs-kamado-joe", "char griller akorn vs kamado joe", "Char-Griller Akorn vs Kamado Joe: Acero vs Cerámica", ["Char-Griller Akorn", "Kamado Joe Classic II"], false, null],

  // T2: parrillas-gas-electricas (20)
  ["parrillas-gas-electricas", "top-ranking", "mejores-parrillas-a-gas", "mejores parrillas a gas", "Mejores Parrillas a Gas de 2, 3 y 4 Quemadores en Amazon", ["Weber Spirit E-325s", "Weber Genesis E-335", "Napoleon Rogue 425", "Char-Broil Performance 340B"], true, "Sleek stainless steel 3-burner propane gas barbecue grill with open lid, glowing sear zone burners and thick steaks sizzling on cast-iron grates in a modern backyard patio"],
  ["parrillas-gas-electricas", "top-ranking", "mejores-parrillas-electricas-sin-humo", "mejores parrillas eléctricas sin humo", "Mejores Parrillas Eléctricas Sin Humo para Casa y Balcón", ["Ninja Foodi Grill AG301", "Tefal OptiGrill+ GC712D", "Weber Pulse 1000", "George Foreman Smokeless"], false, null],
  ["parrillas-gas-electricas", "single-product", "weber-spirit-e-325s-analisis", "weber spirit e-325s", "Weber Spirit E-325s GBS: Análisis con Sear Zone y 3 Quemadores", ["Weber Spirit E-325s", "Weber Spirit II E-310", "Napoleon Freestyle 365"], false, null],
  ["parrillas-gas-electricas", "single-product", "weber-genesis-e-335-analisis", "weber genesis e-335", "Weber Genesis E-335: Análisis del Buque Insignia a Gas", ["Weber Genesis E-335", "Napoleon Rogue XT 425", "Weber Spirit E-325s"], false, null],
  ["parrillas-gas-electricas", "single-product", "weber-q-1200-gas-portatil-analisis", "weber q 1200", "Weber Q 1200 a Gas: Análisis para Terraza Pequeña y Viaje", ["Weber Q 1200", "Weber Q 2200", "Weber Traveler"], false, null],
  ["parrillas-gas-electricas", "single-product", "weber-q-2200-analisis", "weber q 2200", "Weber Q 2200: Análisis, Medidas y Rendimiento en Balcón", ["Weber Q 2200", "Weber Q 1200", "Campingaz Attitude 2100"], false, null],
  ["parrillas-gas-electricas", "single-product", "napoleon-rogue-425-analisis", "napoleon rogue 425", "Napoleon Rogue 425: Análisis de Quemadores y Rejillas Wave", ["Napoleon Rogue 425", "Weber Spirit E-325s", "Napoleon Freestyle 425"], false, null],
  ["parrillas-gas-electricas", "single-product", "char-broil-performance-340b-analisis", "char broil performance 340b", "Char-Broil Performance 340B TRU-Infrared: Análisis", ["Char-Broil Performance 340B", "Weber Spirit II E-310", "Campingaz 3 Series Classic"], false, null],
  ["parrillas-gas-electricas", "single-product", "campingaz-attitude-2100-lx-analisis", "campingaz attitude 2100 lx", "Campingaz Attitude 2100 LX: Análisis de Sobremesa a Gas", ["Campingaz Attitude 2100 LX", "Weber Q 2200", "Weber Traveler"], false, null],
  ["parrillas-gas-electricas", "single-product", "ninja-foodi-grill-ag301-analisis", "ninja foodi grill ag301", "Ninja Foodi Grill AG301: Análisis del Grill Eléctrico 5 en 1", ["Ninja Foodi Grill AG301", "Ninja Foodi MAX AG551", "Tefal OptiGrill+"], false, null],
  ["parrillas-gas-electricas", "single-product", "tefal-optigrill-plus-gc712d-analisis", "tefal optigrill plus gc712d", "Tefal OptiGrill+ GC712D: Análisis del Sensor de Grosor", ["Tefal OptiGrill+ GC712D", "Tefal OptiGrill Elite", "Ninja Foodi Grill AG301"], false, null],
  ["parrillas-gas-electricas", "brand", "mejores-barbacoas-weber-a-gas", "barbacoas weber a gas", "Barbacoas Weber a Gas: Spirit vs Genesis vs Serie Q", ["Weber Q 1200", "Weber Spirit E-325s", "Weber Genesis E-335", "Weber Traveler"], false, null],
  ["parrillas-gas-electricas", "brand", "parrillas-napoleon-gas-modelos", "parrillas napoleon a gas", "Parrillas Napoleon a Gas: Freestyle, Rogue y Prestige", ["Napoleon Freestyle 365", "Napoleon Rogue 425", "Napoleon Prestige 500"], false, null],
  ["parrillas-gas-electricas", "brand", "barbacoas-campingaz-gas-guia", "barbacoas campingaz", "Barbacoas Campingaz a Gas: Serie 3, Serie 4 y Attitude", ["Campingaz Attitude 2100 LX", "Campingaz 3 Series Classic LS", "Campingaz 4 Series Onyx"], false, null],
  ["parrillas-gas-electricas", "product-type", "parrillas-gas-portatiles-sobremesa", "parrillas a gas portátiles", "Mejores Parrillas a Gas Portátiles y de Sobremesa", ["Weber Q 1200", "Weber Traveler", "Campingaz Attitude 2100 LX", "Napoleon TravelQ PRO285"], false, null],
  ["parrillas-gas-electricas", "product-type", "parrillas-gas-infrarrojos-sellado", "parrillas a gas infrarrojos", "Mejores Parrillas a Gas Infrarrojas para Sellar Carne", ["Char-Broil Performance TRU-Infrared", "Napoleon Rogue XT Sizzle Zone", "Char-Broil Professional PRO S"], false, null],
  ["parrillas-gas-electricas", "product-type", "parrillas-electricas-balcon-terraza", "parrillas eléctricas para balcón", "Mejores Barbacoas Eléctricas con Pie para Balcón y Terraza", ["Weber Pulse 1000", "Weber Q 1400", "Severin PG 8565", "Cecotec PerfectSteak 4250"], false, null],
  ["parrillas-gas-electricas", "vs-comparison", "weber-spirit-vs-napoleon-rogue", "weber spirit vs napoleon rogue", "Weber Spirit vs Napoleon Rogue: Comparativa a Gas", ["Weber Spirit E-325s", "Napoleon Rogue 425"], false, null],
  ["parrillas-gas-electricas", "vs-comparison", "ninja-foodi-grill-vs-tefal-optigrill", "ninja foodi grill vs tefal optigrill", "Ninja Foodi Grill vs Tefal OptiGrill+: ¿Cuál Sella Mejor?", ["Ninja Foodi Grill AG301", "Tefal OptiGrill+ GC712D"], false, null],
  ["parrillas-gas-electricas", "vs-comparison", "weber-q-1200-vs-weber-q-2200", "weber q 1200 vs q 2200", "Weber Q 1200 vs Weber Q 2200: Tamaño, Potencia y Uso", ["Weber Q 1200", "Weber Q 2200"], false, null],

  // T3: ahumadores-pellets (16)
  ["ahumadores-pellets", "top-ranking", "mejores-ahumadores-de-pellets", "mejores ahumadores de pellets", "Mejores Ahumadores y Parrillas de Pellets en Amazon", ["Traeger Pro 575", "Pit Boss Navigator 850", "Weber Searwood 600", "Traeger Ironwood 650"], true, "Barrel-style hardwood pellet smoker grill releasing thin blue oak smoke over slow-smoked beef brisket and ribs on an outdoor timber deck at sunset"],
  ["ahumadores-pellets", "single-product", "traeger-pro-575-analisis", "traeger pro 575", "Traeger Pro 575 WiFIRE: Análisis, Control PID y Opiniones", ["Traeger Pro 575", "Traeger Pro 780", "Pit Boss Navigator 850"], true, "Detailed angled photograph of a matte black and bronze wood-pellet smoker with digital side hopper, chimney stack and stainless probe inside an outdoor grilling area"],
  ["ahumadores-pellets", "single-product", "traeger-ironwood-650-analisis", "traeger ironwood 650", "Traeger Ironwood 650: Análisis de Aislamiento y Super Smoke", ["Traeger Ironwood 650", "Traeger Pro 575", "Weber Searwood XL"], false, null],
  ["ahumadores-pellets", "single-product", "pit-boss-navigator-850-analisis", "pit boss navigator 850", "Pit Boss Navigator 850: Análisis con Placa de Llama Directa", ["Pit Boss Navigator 850", "Traeger Pro 575", "Pit Boss Lexington"], false, null],
  ["ahumadores-pellets", "single-product", "weber-searwood-600-analisis", "weber searwood 600", "Weber Searwood 600: Análisis de Sellado Directo con Pellets", ["Weber Searwood 600", "Traeger Ironwood 650", "Pit Boss Navigator 850"], false, null],
  ["ahumadores-pellets", "single-product", "masterbuilt-gravity-series-800-analisis", "masterbuilt gravity series 800", "Masterbuilt Gravity Series 800: Carbón Digital y Plancha", ["Masterbuilt Gravity Series 800", "Masterbuilt Gravity Series 560", "Weber Searwood 600"], false, null],
  ["ahumadores-pellets", "single-product", "ninja-woodfire-og701-analisis", "ninja woodfire og701", "Ninja Woodfire OG701: Análisis del Ahumador Eléctrico Exterior", ["Ninja Woodfire OG701", "Ninja Woodfire Pro XL OG850", "Weber Pulse 1000"], false, null],
  ["ahumadores-pellets", "single-product", "oklahoma-joes-highland-offset-analisis", "oklahoma joes highland offset", "Oklahoma Joe's Highland Offset: Análisis de Ahumador a Leña", ["Oklahoma Joe's Highland", "Char-Griller Smokin' Pro", "Weber Smokey Mountain 47"], false, null],
  ["ahumadores-pellets", "single-product", "weber-smokey-mountain-47-analisis", "weber smokey mountain 47", "Weber Smokey Mountain Cooker 47 cm: Análisis de Bala Clásica", ["Weber Smokey Mountain 47", "Weber Smokey Mountain 57", "ProQ Frontier"], false, null],
  ["ahumadores-pellets", "brand", "ahumadores-traeger-modelos-guia", "ahumadores traeger", "Ahumadores Traeger: Comparativa Pro, Ironwood y Ranger", ["Traeger Ranger", "Traeger Pro 575", "Traeger Ironwood 650", "Traeger Timberline"], false, null],
  ["ahumadores-pellets", "brand", "parrillas-pellets-pit-boss-guia", "parrillas pit boss", "Parrillas de Pellets Pit Boss: Navigator, Austin XL y Portable", ["Pit Boss Navigator 850", "Pit Boss Lexington", "Pit Boss Mahogany 440"], false, null],
  ["ahumadores-pellets", "product-type", "ahumadores-verticales-carbon-agua", "ahumadores verticales de carbón", "Mejores Ahumadores Verticales de Carbón y Agua para Brisket", ["Weber Smokey Mountain 47", "ProQ Frontier Elite", "Char-Broil Bullet Smoker"], false, null],
  ["ahumadores-pellets", "product-type", "mejores-pellets-madera-ahumar-carne", "pellets para ahumar carne", "Mejores Pellets de Madera (Roble, Nogal, Manzano) para Carne", ["Traeger Signature Blend", "Traeger Hickory", "Pit Boss Competition Blend", "Weber GrillMaster Blend"], false, null],
  ["ahumadores-pellets", "product-type", "ahumadores-electricos-terraza-pequena", "ahumadores eléctricos pequeños", "Mejores Ahumadores Eléctricos para Terraza y Principiantes", ["Ninja Woodfire OG701", "Masterbuilt 30-Inch Digital", "Char-Broil Digital Electric"], false, null],
  ["ahumadores-pellets", "vs-comparison", "traeger-pro-575-vs-pit-boss-navigator", "traeger pro 575 vs pit boss navigator", "Traeger Pro 575 vs Pit Boss Navigator: ¿Cuál Ahúma Mejor?", ["Traeger Pro 575", "Pit Boss Navigator 850"], false, null],
  ["ahumadores-pellets", "vs-comparison", "masterbuilt-gravity-vs-traeger-pellets", "masterbuilt gravity vs traeger", "Masterbuilt Gravity vs Traeger: Carbón Digital vs Pellets", ["Masterbuilt Gravity Series 800", "Traeger Pro 575"], false, null],

  // T4: sartenes-hierro-fundido (18)
  ["sartenes-hierro-fundido", "top-ranking", "mejores-sartenes-hierro-fundido-carne", "mejores sartenes de hierro fundido", "Mejores Sartenes de Hierro Fundido para Sellar Carne", ["Lodge L10SK3 26 cm", "Victoria Skillet 25 cm", "Le Creuset Skillet Esmaltada", "Skeppshult 28 cm"], true, "Heavy matte black seasoned cast-iron skillet resting on a rustic dark oak counter with a golden-brown seared steak, rosemary sprig and melted herb butter glistening in warm directional kitchen lighting"],
  ["sartenes-hierro-fundido", "product-type", "mejores-planchas-de-asar-hierro-fundido", "mejores planchas de asar hierro fundido", "Mejores Planchas de Asar de Hierro Fundido y Gas Blackstone", ["Lodge LDP3 Reversible", "Blackstone 22-Inch Tabletop", "Victoria Comal Reversible", "Le Creuset Grill Rectangular"], true, "Reversible heavy cast-iron griddle pan over a gas flame searing thick beef medallions and blistered peppers in a moody culinary studio"],
  ["sartenes-hierro-fundido", "single-product", "lodge-l10sk3-sarten-hierro-fundido-analisis", "lodge l10sk3", "Lodge L10SK3 (26 cm): Análisis de la Sartén Skillet Clásica", ["Lodge L10SK3", "Lodge L8SK3", "Victoria Skillet 25 cm"], true, "Overhead 45-degree DSLR close-up of a thick 26cm cast-iron skillet with dual pour spouts and helper handle on warm slate stone with sea salt flakes and pepper"],
  ["sartenes-hierro-fundido", "single-product", "lodge-l8sgp3-parrilla-acanalada-analisis", "lodge l8sgp3 grill pan", "Lodge L8SGP3 Grill Pan Cuadrada: Análisis para Marcar Bifes", ["Lodge L8SGP3", "Le Creuset Grill Cuadrado", "Staub Grill Americano"], false, null],
  ["sartenes-hierro-fundido", "single-product", "le-creuset-skillet-hierro-esmaltado-analisis", "le creuset skillet hierro fundido", "Le Creuset Skillet de Hierro Esmaltado: Análisis y Durabilidad", ["Le Creuset Signature Skillet 26 cm", "Staub Sartén Hierro 26 cm", "Lodge L10SK3"], false, null],
  ["sartenes-hierro-fundido", "single-product", "staub-sarten-hierro-fundido-analisis", "staub sartén hierro fundido", "Staub Sartén y Grill de Hierro Fundido: Análisis Francés", ["Staub Sartén Hierro 26 cm", "Staub Grill Puro", "Le Creuset Signature Skillet"], false, null],
  ["sartenes-hierro-fundido", "single-product", "skeppshult-hierro-fundido-sueco-analisis", "skeppshult sartén hierro fundido", "Skeppshult 28 cm: Análisis del Hierro Fundido Sueco sin Tóxicos", ["Skeppshult Professional 28 cm", "Lodge L10SK3", "De Buyer Mineral B"], false, null],
  ["sartenes-hierro-fundido", "single-product", "victoria-skillet-hierro-fundido-analisis", "sartén victoria hierro fundido", "Sartén Victoria de Hierro Fundido: Análisis Calidad-Precio", ["Victoria Skillet 25 cm", "Victoria Skillet 30 cm", "Lodge L10SK3"], false, null],
  ["sartenes-hierro-fundido", "single-product", "blackstone-22-plancha-gas-analisis", "blackstone 22 plancha gas", "Blackstone 22 Pulgadas a Gas: Análisis para Exterior y Smash", ["Blackstone 22-Inch Tabletop", "Blackstone 28-Inch", "Weber Slate 30"], false, null],
  ["sartenes-hierro-fundido", "single-product", "de-buyer-mineral-b-acero-carbono-analisis", "de buyer mineral b", "De Buyer Mineral B de Acero al Carbono: Análisis para Carne", ["De Buyer Mineral B 28 cm", "Lodge L10SK3", "Matfer Bourgeat Black Steel"], false, null],
  ["sartenes-hierro-fundido", "brand", "sartenes-lodge-hierro-fundido-guia", "sartenes lodge guía", "Sartenes Lodge de Hierro Fundido: Tamaños L8, L10 y L12", ["Lodge L8SK3", "Lodge L10SK3", "Lodge L12SK3", "Lodge L8SGP3"], false, null],
  ["sartenes-hierro-fundido", "brand", "sartenes-tramontina-hierro-acero-guia", "sartenes tramontina carne", "Sartenes y Planchas Tramontina para Carne: Modelos y Gamas", ["Tramontina Cast Iron Skillet 10", "Tramontina Tri-Ply Clad", "Tramontina Churrasco Grill"], false, null],
  ["sartenes-hierro-fundido", "product-type", "sartenes-acero-carbono-sellar-carne", "sartenes acero al carbono carne", "Mejores Sartenes de Acero al Carbono para Sellar Cortes", ["De Buyer Mineral B", "Matfer Bourgeat Black Steel", "Made In Carbon Steel", "Lodge Carbon Steel"], false, null],
  ["sartenes-hierro-fundido", "product-type", "sartenes-grill-acanaladas-induccion", "sartenes grill inducción", "Mejores Sartenes Grill Acanaladas Compatibles con Inducción", ["Lodge L8SGP3", "Le Creuset Grill Cuadrado", "Staub Grill 26 cm", "BRA Efficient Grill"], false, null],
  ["sartenes-hierro-fundido", "product-type", "ollas-holandesas-dutch-oven-estofados", "mejores ollas holandesas hierro fundido", "Mejores Ollas Holandesas (Dutch Oven) para Costillares Lentos", ["Lodge EC6D43 Esmaltada", "Le Creuset Cocotte 24 cm", "Staub Cocotte 24 cm", "Amazon Basics Dutch Oven"], false, null],
  ["sartenes-hierro-fundido", "vs-comparison", "lodge-vs-victoria-hierro-fundido", "lodge vs victoria hierro fundido", "Lodge vs Victoria: Comparativa de Sartenes de Hierro Fundido", ["Lodge L10SK3", "Victoria Skillet 25 cm"], false, null],
  ["sartenes-hierro-fundido", "vs-comparison", "le-creuset-vs-staub-hierro-fundido", "le creuset vs staub", "Le Creuset vs Staub: ¿Cuál Conviene Más para Sellar y Brasear?", ["Le Creuset Signature Skillet", "Staub Sartén Hierro 26 cm"], false, null],
  ["sartenes-hierro-fundido", "vs-comparison", "hierro-fundido-vs-acero-carbono-sarten", "hierro fundido vs acero al carbono", "Hierro Fundido vs Acero al Carbono: Comparativa en Cocina", ["Lodge L10SK3", "De Buyer Mineral B 28 cm"], false, null],

  // T5: cuchillos-tablas (22)
  ["cuchillos-tablas", "top-ranking", "mejores-cuchillos-para-carne", "mejores cuchillos para carne", "Mejores Cuchillos para Cortar Carne y Parrilla en Amazon", ["Victorinox Fibrox 20 cm", "Wüsthof Classic 20 cm", "Zwilling Pro Chef", "Arcos Riviera Blanc"], true, "Forged stainless steel butcher and steak carving knives arranged beside a freshly sliced medium-rare beef ribeye on an end-grain walnut board in warm natural daylight"],
  ["cuchillos-tablas", "product-type", "mejores-tablas-de-cortar-madera-carne", "mejores tablas de cortar madera carne", "Mejores Tablas de Cortar de Madera (Teca y Arce) con Canal", ["John Boos Maple R03", "Teakhaus End Grain 61x46", "Tramontina Churrasco Teca", "Sonder LA End Grain"], true, "Thick artisanal end-grain teak and maple butcher block carving board with juice groove, brass side grips and rosemary sprigs on a clean granite kitchen island"],
  ["cuchillos-tablas", "single-product", "victorinox-fibrox-cuchillo-chuletero-analisis", "victorinox fibrox cuchillo carne", "Victorinox Fibrox Pro: Análisis del Favorito de Carniceros", ["Victorinox Fibrox Pro 20 cm", "Victorinox Fibrox Trinchador 25 cm", "Victorinox Grand Maître"], true, "Sharp ergonomic Swiss chef and slicing knife with matte black slip-resistant handle resting diagonally on a seasoned maple cutting board in crisp studio-natural light"],
  ["cuchillos-tablas", "single-product", "wusthof-classic-cuchillo-chef-analisis", "wusthof classic cuchillo", "Wüsthof Classic 20 cm: Análisis del Acero Forjado de Solingen", ["Wüsthof Classic 20 cm", "Wüsthof Classic Ikon", "Zwilling Pro 20 cm"], false, null],
  ["cuchillos-tablas", "single-product", "zwilling-pro-cuchillo-carne-analisis", "zwilling pro cuchillo", "Zwilling Pro 20 cm: Análisis de Hoja Curva y Equilibrio", ["Zwilling Pro 20 cm", "Zwilling Four Star", "Wüsthof Classic 20 cm"], false, null],
  ["cuchillos-tablas", "single-product", "global-g2-cuchillo-japones-analisis", "global g2 cuchillo", "Global G-2: Análisis del Cuchillo Japonés Monopieza para Carne", ["Global G-2 20 cm", "Shun Classic 20 cm", "Tojiro DP 21 cm"], false, null],
  ["cuchillos-tablas", "single-product", "shun-classic-chef-damasco-analisis", "shun classic cuchillo", "Shun Classic 20 cm Acero VG-MAX: Análisis para Cortar Carne", ["Shun Classic 20 cm", "Miyabi 5000MCD", "Global G-2"], false, null],
  ["cuchillos-tablas", "single-product", "arcos-riviera-cuchillo-jamonero-carne-analisis", "arcos riviera cuchillo", "Arcos Riviera: Análisis del Acero Nitrum Español en Parrilla", ["Arcos Riviera 20 cm", "Arcos Manhattan", "Victorinox Fibrox"], false, null],
  ["cuchillos-tablas", "single-product", "tramontina-churrasco-set-cuchillos-analisis", "tramontina churrasco cuchillos", "Set Tramontina Churrasco Jumbo: Análisis para Mesa Parrillera", ["Tramontina Churrasco Jumbo 12 piezas", "Tramontina Polywood", "Victorinox Swiss Classic Steak"], false, null],
  ["cuchillos-tablas", "single-product", "john-boos-tabla-arce-analisis", "john boos tabla de cortar", "John Boos Block de Arce: Análisis de la Tabla de Steakhouse", ["John Boos Maple R03", "Teakhaus End Grain", "Catskill Craftsmen"], false, null],
  ["cuchillos-tablas", "single-product", "teakhaus-tabla-teca-end-grain-analisis", "teakhaus tabla teca", "Teakhaus End Grain con Canal de Jugos: Análisis y Cuidado", ["Teakhaus End Grain 51x38", "John Boos Maple R03", "Tramontina Teca"], false, null],
  ["cuchillos-tablas", "brand", "cuchillos-victorinox-carne-parrilla-guia", "cuchillos victorinox carne", "Cuchillos Victorinox para Carne: Fibrox, Swiss Classic y Grand Maître", ["Victorinox Fibrox 20 cm", "Victorinox Deshuesador Curvo", "Victorinox Swiss Classic Steak", "Victorinox Grand Maître"], false, null],
  ["cuchillos-tablas", "brand", "cuchillos-wusthof-gamas-comparativa", "cuchillos wusthof gamas", "Cuchillos Wüsthof: Diferencias entre Classic, Ikon y Gourmet", ["Wüsthof Classic", "Wüsthof Classic Ikon", "Wüsthof Gourmet"], false, null],
  ["cuchillos-tablas", "brand", "cuchillos-arcos-carne-guia", "cuchillos arcos para carne", "Cuchillos Arcos para Carne y Asado: Riviera, Kyoto y Maitre", ["Arcos Riviera", "Arcos Kyoto", "Arcos Serie 2900 Carnicero"], false, null],
  ["cuchillos-tablas", "brand", "cuchillos-tramontina-churrasco-guia", "cuchillos tramontina churrasco", "Cuchillos Tramontina Churrasco: Polywood vs Century vs Jumbo", ["Tramontina Polywood", "Tramontina Churrasco Jumbo", "Tramontina Century"], false, null],
  ["cuchillos-tablas", "product-type", "juegos-cuchillos-chuleteros-mesa", "cuchillos chuleteros de mesa", "Mejores Juegos de Cuchillos Chuleteros para Mesa (Filo Liso vs Sierra)", ["Tramontina Churrasco Jumbo", "Wüsthof Classic Steak Set", "Victorinox Swiss Classic", "Arcos Chuletero"], false, null],
  ["cuchillos-tablas", "product-type", "cuchillos-trinchadores-brisket-largo", "cuchillos trinchadores brisket", "Mejores Cuchillos Trinchadores Largos para Brisket y Picaña", ["Victorinox Fibrox Slicing 30 cm", "Mercer Culinary Millennia", "Dalstrong Gladiator 30 cm"], false, null],
  ["cuchillos-tablas", "product-type", "cuchillos-deshuesadores-limpiar-carne", "cuchillos deshuesadores carne", "Mejores Cuchillos Deshuesadores Curvos para Limpiar Cortes", ["Victorinox Fibrox Deshuesador 15 cm", "Wüsthof Classic Boning", "Arcos 2900 Deshuesador"], false, null],
  ["cuchillos-tablas", "product-type", "piedras-afilar-chairas-cuchillos-carne", "piedras de afilar y chairas", "Mejores Piedras de Afilar (Whetstone) y Chairas para Carnicería", ["Shapton Kuromaku 1000", "Victorinox Chaira Acero", "Work Sharp Precision Adjust"], false, null],
  ["cuchillos-tablas", "vs-comparison", "wusthof-classic-vs-zwilling-pro", "wusthof classic vs zwilling pro", "Wüsthof Classic vs Zwilling Pro: Duelo Alemán para Carne", ["Wüsthof Classic 20 cm", "Zwilling Pro 20 cm"], false, null],
  ["cuchillos-tablas", "vs-comparison", "victorinox-fibrox-vs-wusthof-classic", "victorinox fibrox vs wusthof classic", "Victorinox Fibrox vs Wüsthof Classic: ¿Vale Pagar el Triple?", ["Victorinox Fibrox 20 cm", "Wüsthof Classic 20 cm"], false, null],
  ["cuchillos-tablas", "vs-comparison", "john-boos-vs-teakhaus-tabla-cortar", "john boos vs teakhaus", "John Boos vs Teakhaus: Arce End-Grain vs Teca para Asados", ["John Boos Maple R03", "Teakhaus End Grain"], false, null],

  // T6: termometros-carne (14)
  ["termometros-carne", "top-ranking", "mejores-termometros-para-carne", "mejores termómetros para carne", "Mejores Termómetros para Carne Instantáneos e Inalámbricos", ["MEATER Pro", "ThermoPro TP19H", "ThermoWorks Thermapen ONE", "Inkbird IBT-4XS"], true, "Precision digital instant-read and wireless stainless steel meat thermometer probes resting beside a thick resting steak on a dark butcher board with glowing embers softly blurred behind"],
  ["termometros-carne", "single-product", "meater-pro-termometro-inalambrico-analisis", "meater pro termómetro", "MEATER Pro (MEATER 2 Plus): Análisis hasta 550 °C sin Cables", ["MEATER Pro", "MEATER Plus", "Inkbird INT-11P-B"], true, "Macro close-up photograph of a sleek brushed stainless steel wireless smart meat probe resting on its bamboo charging dock next to a cast-iron skillet and herbs"],
  ["termometros-carne", "single-product", "meater-plus-analisis-opiniones", "meater plus termómetro", "MEATER Plus: Análisis, Alcance Bluetooth y Límites Reales", ["MEATER Plus", "MEATER Pro", "ThermoPro TempSpike"], false, null],
  ["termometros-carne", "single-product", "thermopro-tp19h-analisis", "thermopro tp19h", "ThermoPro TP19H: Análisis del Instantáneo Impermeable", ["ThermoPro TP19H", "ThermoPro TP03H", "Inkbird IHT-1P"], false, null],
  ["termometros-carne", "single-product", "thermopro-tp829-4-sondas-analisis", "thermopro tp829", "ThermoPro TP829 (4 Sondas): Análisis para Ahumados Largos", ["ThermoPro TP829", "Inkbird IBT-4XS", "ThermoPro TP20"], false, null],
  ["termometros-carne", "single-product", "thermoworks-thermapen-one-analisis", "thermapen one análisis", "ThermoWorks Thermapen ONE: Análisis del Estándar Profesional", ["ThermoWorks Thermapen ONE", "ThermoPro TP19H", "Lavetools Javelin PRO"], false, null],
  ["termometros-carne", "single-product", "inkbird-ibt-4xs-bluetooth-analisis", "inkbird ibt-4xs", "Inkbird IBT-4XS: Análisis del Termómetro Bluetooth de 4 Sondas", ["Inkbird IBT-4XS", "ThermoPro TP829", "Weber Connect Smart Hub"], false, null],
  ["termometros-carne", "single-product", "weber-connect-smart-grilling-hub-analisis", "weber connect smart grilling hub", "Weber Connect Smart Grilling Hub: Análisis con App Paso a Paso", ["Weber Connect Smart Hub", "MEATER Pro", "Inkbird IBBQ-4T"], false, null],
  ["termometros-carne", "brand", "termometros-thermopro-modelos-guia", "termómetros thermopro", "Termómetros ThermoPro para Carne: TP03, TP19H, TP829 y TempSpike", ["ThermoPro TP03H", "ThermoPro TP19H", "ThermoPro TP829", "ThermoPro TempSpike"], false, null],
  ["termometros-carne", "brand", "termometros-meater-comparativa-gamas", "termómetros meater", "Termómetros MEATER: Original, Plus, Pro y MEATER Block", ["MEATER Plus", "MEATER Pro", "MEATER Block"], false, null],
  ["termometros-carne", "product-type", "termometros-inalambricos-wifi-bluetooth-parrilla", "termómetros inalámbricos para parrilla", "Mejores Termómetros Inalámbricos Sin Cable para Brasa y Horno", ["MEATER Pro", "ThermoPro TempSpike", "Inkbird INT-11P-B", "Chef iQ Smart Thermometer"], false, null],
  ["termometros-carne", "product-type", "termometros-infrarrojos-temperatura-plancha", "termómetros infrarrojos plancha", "Mejores Termómetros Infrarrojos Láser para Medir Plancha y Piedra", ["ThermoPro TP30", "Etekcity Lasergrip 1080", "Inkbird INK-IFT01"], false, null],
  ["termometros-carne", "vs-comparison", "meater-plus-vs-meater-pro", "meater plus vs meater pro", "MEATER Plus vs MEATER Pro: Resistencia al Fuego y Precisión", ["MEATER Plus", "MEATER Pro"], false, null],
  ["termometros-carne", "vs-comparison", "thermopro-tp19h-vs-thermapen-one", "thermopro tp19h vs thermapen one", "ThermoPro TP19H vs Thermapen ONE: ¿Merece la Diferencia?", ["ThermoPro TP19H", "ThermoWorks Thermapen ONE"], false, null],

  // T7: sous-vide-vacio (14)
  ["sous-vide-vacio", "top-ranking", "mejores-maquinas-sous-vide", "mejores máquinas sous vide", "Mejores Máquinas Sous Vide (Roner) para Carne en Casa", ["Anova Precision Cooker 3.0", "Breville Joule Turbo", "Inkbird ISV-100W", "KitchenBoss G320"], true, "Sleek brushed stainless steel sous vide immersion circulator clipped to a clear polycarbonate water bath gently cooking vacuum-sealed marbled steaks with herbs in a bright chef kitchen"],
  ["sous-vide-vacio", "product-type", "mejores-envasadoras-al-vacio-carne", "mejores envasadoras al vacío carne", "Mejores Envasadoras al Vacío para Carne Madurada y Congelar", ["FoodSaver FFS005X", "FoodSaver VS3190", "Cecotec SealVac 140", "Bonsenkitchen VS3802"], true, "Modern matte stainless vacuum sealer machine sealing a fresh marbled beef cut with garlic and thyme inside a clear textured bag on a clean marble kitchen counter"],
  ["sous-vide-vacio", "single-product", "anova-precision-cooker-3-analisis", "anova precision cooker 3.0", "Anova Precision Cooker 3.0 (1100W): Análisis y Estabilidad", ["Anova Precision Cooker 3.0", "Anova Nano", "Inkbird ISV-100W"], false, null],
  ["sous-vide-vacio", "single-product", "breville-joule-turbo-sous-vide-analisis", "breville joule turbo sous vide", "Breville Joule Turbo Sous Vide: Análisis del Circulador Compacto", ["Breville Joule Turbo", "Anova Precision Cooker 3.0", "Anova Pro"], false, null],
  ["sous-vide-vacio", "single-product", "inkbird-isv-100w-sous-vide-analisis", "inkbird isv-100w", "Inkbird ISV-100W WiFi: Análisis del Sous Vide Calidad-Precio", ["Inkbird ISV-100W", "Inkbird ISV-200W", "Anova Nano"], false, null],
  ["sous-vide-vacio", "single-product", "foodsaver-vs3190-envasadora-analisis", "foodsaver vs3190", "FoodSaver VS3190: Análisis de Modo Húmedo y Marinado Rápido", ["FoodSaver VS3190", "FoodSaver FFS005X", "Status SV2000"], false, null],
  ["sous-vide-vacio", "single-product", "cecotec-sealvac-steel-envasadora-analisis", "cecotec sealvac envasadora", "Cecotec SealVac Steel: Análisis para Sellado de Carnes en Casa", ["Cecotec SealVac Steel", "FoodSaver FFS017X", "Bonsenkitchen VS3802"], false, null],
  ["sous-vide-vacio", "brand", "circuladores-anova-sous-vide-guia", "anova sous vide modelos", "Anova Sous Vide: Comparativa Nano, Precision 3.0 y Pro", ["Anova Precision Cooker Nano", "Anova Precision Cooker 3.0", "Anova Precision Cooker Pro"], false, null],
  ["sous-vide-vacio", "brand", "envasadoras-foodsaver-modelos-guia", "envasadoras foodsaver", "Envasadoras al Vacío FoodSaver: Qué Modelo Comprar para Carne", ["FoodSaver FFS017X", "FoodSaver FFS005X", "FoodSaver VS3190"], false, null],
  ["sous-vide-vacio", "product-type", "bolsas-rollos-vacio-sous-vide-sin-bpa", "bolsas envasar al vacío sous vide", "Mejores Bolsas y Rollos Gofrados para Vacío y Sous Vide Sin BPA", ["FoodSaver Rollos 28 cm", "Bonsenkitchen Rollos Gofrados", "Stasher Silicona Reutilizable"], false, null],
  ["sous-vide-vacio", "product-type", "contenedores-cubetas-tapa-sous-vide", "contenedores para sous vide", "Mejores Contenedores de Policarbonato con Tapa para Sous Vide", ["EVERIE 12 Qt Collapsible", "LIPAVI C10 12L", "Anova Precision Container 16L"], false, null],
  ["sous-vide-vacio", "product-type", "sopletes-culinarios-sellar-carne-sous-vide", "sopletes culinarios sellar carne", "Mejores Sopletes Culinarios (Searzall y Gas) para Sellar Carne", ["Bernzomatic TS8000", "Iwatani PRO2 Butane Torch", "GrillBlazer Su-VGun"], false, null],
  ["sous-vide-vacio", "vs-comparison", "anova-precision-vs-breville-joule", "anova vs breville joule", "Anova Precision 3.0 vs Breville Joule Turbo: Comparativa Sous Vide", ["Anova Precision Cooker 3.0", "Breville Joule Turbo"], false, null],
  ["sous-vide-vacio", "vs-comparison", "anova-precision-vs-inkbird-isv-100w", "anova vs inkbird sous vide", "Anova 3.0 vs Inkbird ISV-100W: ¿Vale la Pena Ahorrar?", ["Anova Precision Cooker 3.0", "Inkbird ISV-100W"], false, null],

  // T8: accesorios-carbon (16)
  ["accesorios-carbon", "top-ranking", "mejores-accesorios-de-parrilla", "mejores accesorios de parrilla", "Mejores Accesorios de Parrilla y Barbacoa Imprescindibles", ["Weber Rapidfire Chimenea", "OXO Good Grips Pinzas 40 cm", "Grillart Cepillo sin Cerdas", "RAPICCA Guantes Ignífugos"], true, "Curated artisan barbecue tool set featuring stainless steel locking tongs, charcoal chimney starter, suede heat-resistant gloves and brass-bristle-free scraper laid on warm cedar wood beside glowing embers"],
  ["accesorios-carbon", "product-type", "mejor-carbon-vegetal-para-parrilla", "mejor carbón vegetal para parrilla", "Mejor Carbón Vegetal para Parrilla: Marabú, Quebracho y Briquetas", ["Fogo Super Premium Lump", "Kamado Joe Big Block", "Weber Briquetas 8 kg", "Kingsford Original"], true, "Large dense irregular lumps of natural hardwood charcoal glowing orange-red inside a heavy steel fire grate with crisp blue-white ash edges in dramatic side lighting"],
  ["accesorios-carbon", "single-product", "weber-rapidfire-chimenea-encendido-analisis", "weber rapidfire chimenea", "Weber Rapidfire Chimenea de Encendido: Análisis y Uso Correcto", ["Weber Rapidfire Chimenea Grande", "Weber Rapidfire Compacta", "Char-Broil Chimney Starter"], false, null],
  ["accesorios-carbon", "single-product", "fogo-super-premium-carbon-lump-analisis", "fogo super premium carbón", "Carbón Fogo Super Premium Lump: Análisis de Poder Calorífico", ["Fogo Super Premium Lump", "Kamado Joe Big Block", "Jealous Devil Chunx"], false, null],
  ["accesorios-carbon", "single-product", "weber-briquetas-carbon-analisis", "weber briquetas carbón", "Briquetas de Carbón Weber: Análisis de Duración y Estabilidad", ["Weber Briquetas 8 kg", "Kingsford Original", "Kokoko Eggs"], false, null],
  ["accesorios-carbon", "single-product", "oxo-good-grips-pinzas-parrilla-analisis", "oxo good grips pinzas parrilla", "Pinzas OXO Good Grips 40 cm: Análisis de Ergonomía y Agarre", ["OXO Good Grips 40 cm", "Weber Precision Pinzas", "Cuisinart Grill Tongs"], false, null],
  ["accesorios-carbon", "single-product", "sal-maldon-escamas-parrilla-analisis", "sal maldon escamas carne", "Sal Maldon en Escamas: Por Qué la Usan los Steakhouses", ["Sal Maldon Original 250 g", "Sal Maldon Ahumada", "Sal de Maras Rosada Peruana"], false, null],
  ["accesorios-carbon", "brand", "accesorios-weber-parrilla-imprescindibles", "accesorios weber parrilla", "Accesorios Weber para Parrilla: Chimenea, Fundas y Sistema GBS", ["Weber Rapidfire", "Weber Precision Set", "Weber Sear Grate GBS", "Weber Funda Premium"], false, null],
  ["accesorios-carbon", "product-type", "guantes-ignifugos-parrilla-alta-temperatura", "guantes ignífugos para parrilla", "Mejores Guantes Ignífugos para Parrilla y Horno (hasta 800 °C)", ["RAPICCA Cuero 40 cm", "Grill Armor Aramid", "Weber Guantes Premium"], false, null],
  ["accesorios-carbon", "product-type", "cepillos-limpiar-parrilla-sin-cerdas", "cepillos limpiar parrilla sin cerdas", "Mejores Cepillos para Limpiar Parrilla Sin Cerdas Metálicas", ["Grillart Bristle-Free", "Grill Rescue Brush", "OXO Good Grips Nylon/Acero"], false, null],
  ["accesorios-carbon", "product-type", "piedras-encendedores-naturales-carbon", "encendedores naturales para carbón", "Mejores Pastillas de Encendido Natural sin Queroseno para Carbón", ["Weber Lighter Cubes", "Tumbleweeds Royal Oak", "Looftlighter Encendedor Eléctrico"], false, null],
  ["accesorios-carbon", "product-type", "fundas-impermeables-barbacoa-exterior", "fundas impermeables barbacoa", "Mejores Fundas Impermeables para Barbacoa y Parrilla Exterior", ["Weber Funda Premium 57 cm", "Classic Accessories Veranda", "Unicook Heavy Duty"], false, null],
  ["accesorios-carbon", "product-type", "astillas-trozos-madera-ahumar-chunks", "madera para ahumar carne chunks", "Mejores Maderas y Chunks para Ahumar Carne (Roble, Mezquite, Cerezo)", ["Weber Wood Chunks Hickory", "Western BBQ Mesquite", "Kamado Joe Apple Wood"], false, null],
  ["accesorios-carbon", "product-type", "soportes-costillas-cestas-carbon-parrilla", "cestas carbón y soporte costillas", "Mejores Cestas de Carbón, Slow 'N Sear y Soportes para Costillas", ["SnS Grills Slow 'N Sear Deluxe", "Weber Char-Baskets", "Weber Soporte Costillas"], false, null],
  ["accesorios-carbon", "vs-comparison", "carbon-quebracho-marabu-vs-briquetas", "carbón vegetal vs briquetas", "Carbón Vegetal en Trozos (Marabú/Quebracho) vs Briquetas", ["Fogo Super Premium Lump", "Weber Briquetas 8 kg"], false, null],
  ["accesorios-carbon", "vs-comparison", "chimenea-encendido-vs-looftlighter", "chimenea encendido vs looftlighter", "Chimenea de Encendido vs Looftlighter Eléctrico: ¿Cuál Conviene?", ["Weber Rapidfire Chimenea", "Looftlighter Original"], false, null],

  // T9: hamburguesas-en-casa (8)
  ["hamburguesas-en-casa", "top-ranking", "mejores-prensas-smash-burger", "mejores prensas smash burger", "Mejores Prensas para Smash Burger de Acero y Hierro Fundido", ["Lodge LGPR3 Hierro Fundido", "Cuisinart CSBP-100 Acero", "Sasquash Heavy Duty", "Victoria Prensa 16 cm"], false, null],
  ["hamburguesas-en-casa", "single-product", "kitchenaid-picadora-carne-metalica-analisis", "kitchenaid picadora de carne metálica", "Accesorio Picadora de Carne Metálica KitchenAid: Análisis", ["KitchenAid KSMMGA Metálica", "Bosch ProPower MFW68660", "STX Turboforce 3000"], false, null],
  ["hamburguesas-en-casa", "single-product", "cuisinart-griddler-gr-4n-analisis", "cuisinart griddler", "Cuisinart Griddler 5 en 1: Análisis para Hamburguesas y Plancha", ["Cuisinart GR-4NP1 Griddler", "Ninja Foodi Grill", "Tefal OptiGrill+"], false, null],
  ["hamburguesas-en-casa", "single-product", "lodge-prensa-hierro-fundido-lgpr3-analisis", "lodge prensa hierro fundido", "Prensa de Hierro Fundido Lodge LGPR3: Análisis para Smash", ["Lodge LGPR3", "Cuisinart CSBP-100", "Victoria Prensa Redonda"], false, null],
  ["hamburguesas-en-casa", "brand", "accesorios-cuisinart-hamburguesas-parrilla", "accesorios cuisinart hamburguesas", "Equipamiento Cuisinart para Smash Burgers y Plancha Casera", ["Cuisinart CSBP-100", "Cuisinart Griddler", "Cuisinart Espátula Smash"], false, null],
  ["hamburguesas-en-casa", "product-type", "mejores-picadoras-de-carne-electricas-casa", "mejores picadoras de carne eléctricas", "Mejores Picadoras de Carne Eléctricas para Moler Cortes Angus", ["Bosch ProPower MFW68660", "KitchenAid KSMMGA", "Kenwood MG510", "STX Turboforce"], false, null],
  ["hamburguesas-en-casa", "product-type", "espatulas-campanas-vapor-smash-burger", "espátulas y campanas smash burger", "Mejores Espátulas Rígidas y Campanas Funde-Queso para Burgers", ["Mercer Culinary Hell's Handle", "Cuisinart Melting Dome", "Blackstone Burger Kit"], false, null],
  ["hamburguesas-en-casa", "vs-comparison", "prensa-hierro-fundido-vs-acero-inoxidable-smash", "prensa hierro fundido vs acero inoxidable", "Prensa de Hierro Fundido vs Acero Inoxidable para Smash Burger", ["Lodge LGPR3", "Cuisinart CSBP-100"], false, null],
];

// =========================================================================
// 170 INFORMATIONAL ARTICLES ACROSS 8 CLUSTERS (0 images, trend-driven)
// =========================================================================
const INFO_SPECS = [
  // I1: cortes-de-carne (30)
  ["cortes-de-carne", "que-es-la-picana-corte-de-carne", "qué es la picaña corte de carne", "Qué es la Picaña (Tapa de Cuadril): Cómo Identificarla y Cortarla", ["Victorinox Fibrox 20 cm", "ThermoPro TP19H"]],
  ["cortes-de-carne", "bife-de-chorizo-vs-ribeye-diferencias", "bife de chorizo vs ribeye", "Bife de Chorizo vs Ribeye (Bife Ancho): Diferencias en Sabor y Grasa", ["Lodge L10SK3", "MEATER Pro"]],
  ["cortes-de-carne", "que-es-el-corte-tomahawk-peso-coccion", "qué es el corte tomahawk", "Qué es el Corte Tomahawk: Peso Ideal, Grosor y Cómo Asarlo", ["MEATER Pro", "Weber Master-Touch GBS E-5750"]],
  ["cortes-de-carne", "entrana-fina-vs-vacio-diferencias", "entraña vs vacío diferencias", "Entraña Fina vs Vacío: Qué Corte Elegir para la Parrilla", ["Victorinox Fibrox Deshuesador", "Weber Rapidfire"]],
  ["cortes-de-carne", "t-bone-vs-porterhouse-diferencias", "t-bone vs porterhouse", "T-Bone vs Porterhouse: Diferencia en el Lomo y Cómo Cocinarlos", ["ThermoPro TP19H", "Lodge L10SK3"]],
  ["cortes-de-carne", "asado-de-tira-grosor-ideal-parrilla", "asado de tira grosor ideal", "Asado de Tira (Costilla Transversal): Grosor Ideal y Tiempo de Fuego", ["Weber Master-Touch GBS E-5750", "OXO Good Grips Pinzas"]],
  ["cortes-de-carne", "lomo-fino-solomillo-como-sellarlo", "lomo fino cómo sellarlo", "Lomo Fino (Solomillo de Res): Cómo Sellarlo sin Secarlo", ["Lodge L10SK3", "ThermoWorks Thermapen ONE"]],
  ["cortes-de-carne", "que-es-el-bife-ancho-ojo-de-bife", "qué es el bife ancho", "Qué es el Bife Ancho (Ojo de Bife) y Por Qué es Tan Jugoso", ["Lodge L10SK3", "Sal Maldon Original"]],
  ["cortes-de-carne", "cuadril-colita-de-cuadril-usos-parrilla", "colita de cuadril parrilla", "Cuadril y Colita de Cuadril: Cómo Cortar y Preparar a la Brasa", ["Victorinox Fibrox 20 cm", "John Boos Maple R03"]],
  ["cortes-de-carne", "que-es-el-brisket-pecho-de-res", "qué es el brisket pecho de res", "Qué es el Brisket (Pecho de Res): Punto, Flat y Cómo Limpiarlo", ["Traeger Pro 575", "Victorinox Fibrox Slicing 30 cm"]],
  ["cortes-de-carne", "equivalencias-cortes-carne-peru-argentina-espana-usa", "equivalencias cortes de carne", "Tabla de Equivalencias de Cortes de Carne: Perú, Argentina, España y EE. UU.", ["Victorinox Fibrox 20 cm", "Teakhaus End Grain"]],
  ["cortes-de-carne", "cuanta-carne-calcular-por-persona-parrilla", "cuánta carne calcular por persona parrilla", "Cuánta Carne Calcular por Persona para un Asado (Con y Sin Hueso)", ["ThermoPro TP19H", "Weber Master-Touch GBS E-5750"]],
  ["cortes-de-carne", "que-es-la-entrana-gruesa-y-como-limpiarla", "cómo limpiar la entraña", "Cómo Limpiar la Membrana de la Entraña Sin Romper las Fibras", ["Victorinox Fibrox Deshuesador", "Teakhaus End Grain"]],
  ["cortes-de-carne", "punta-de-anca-picana-mismo-corte", "punta de anca vs picaña", "Punta de Anca, Picaña y Tapa de Cuadril: ¿Son Exactamente el Mismo Corte?", ["John Boos Maple R03", "MEATER Plus"]],
  ["cortes-de-carne", "que-es-el-new-york-strip-equivalencia", "qué es el new york strip", "Qué es el New York Strip y Cómo Equivale al Bife de Chorizo", ["Lodge L10SK3", "ThermoPro TP19H"]],
  ["cortes-de-carne", "chuleta-de-lomo-alto-vs-lomo-bajo", "lomo alto vs lomo bajo", "Lomo Alto vs Lomo Bajo en España: Diferencias de Veta y Uso", ["Wüsthof Classic 20 cm", "Lodge L8SGP3"]],
  ["cortes-de-carne", "que-es-el-flat-iron-steak-corte", "qué es el flat iron steak", "Qué es el Flat Iron Steak: El Corte Tierno Poco Conocido", ["Lodge L10SK3", "ThermoPro TP19H"]],
  ["cortes-de-carne", "que-es-el-denver-steak-corte", "qué es el denver steak", "Qué es el Denver Steak: Marmoleo, Sabor y Cómo Asarlo", ["De Buyer Mineral B", "MEATER Pro"]],
  ["cortes-de-carne", "que-es-el-bavette-o-flank-steak", "bavette vs flank steak", "Flank Steak y Bavette: Cómo Cortar a Contracarril para Tiernizar", ["Victorinox Fibrox 20 cm", "Teakhaus End Grain"]],
  ["cortes-de-carne", "costillar-de-res-short-ribs-coccion", "short ribs costillar de res", "Short Ribs (Costillar de Res): Diferencia entre Corte Inglés y Flanken", ["Lodge EC6D43 Esmaltada", "Traeger Pro 575"]],
  ["cortes-de-carne", "cortes-de-carne-para-hamburguesas-proporcion-grasa", "cortes de carne para hamburguesas", "Mejores Cortes de Res para Moler Hamburguesas (Proporción 80/20)", ["KitchenAid KSMMGA Metálica", "Lodge LGPR3"]],
  ["cortes-de-carne", "cortes-con-hueso-vs-sin-hueso-sabor", "carne con hueso vs sin hueso", "Carne Con Hueso vs Sin Hueso: ¿Realmente Aporta Más Sabor?", ["ThermoPro TP19H", "Weber Master-Touch GBS E-5750"]],
  ["cortes-de-carne", "como-cortar-la-carne-contra-la-fibra", "cortar carne contra la fibra", "Cómo Identificar y Cortar la Carne en Contra de la Fibra", ["Victorinox Fibrox 20 cm", "John Boos Maple R03"]],
  ["cortes-de-carne", "que-grosor-pedir-en-carniceria-para-bife", "grosor ideal para bife a la parrilla", "Qué Grosor Pedir en Carnicería para Bife de Chorizo y Ribeye", ["ThermoWorks Thermapen ONE", "Lodge L10SK3"]],
  ["cortes-de-carne", "que-es-la-arana-o-spider-steak", "qué es el corte araña carne", "Qué es el Corte Araña (Spider Steak) y Cómo Aprovecharlo", ["Lodge L10SK3", "OXO Good Grips Pinzas"]],
  ["cortes-de-carne", "que-es-el-corte-picana-con-tapa-de-grasa", "grasa de la picaña se come", "Cómo Hacer Cortes en Diamante en la Grasa de la Picaña", ["Victorinox Fibrox 20 cm", "Fogo Super Premium Lump"]],
  ["cortes-de-carne", "mollejas-y-achuras-parrilla-limpieza", "cómo limpiar mollejas parrilla", "Cómo Limpiar y Blanquear Mollejas y Achuras Antes de la Parrilla", ["OXO Good Grips Pinzas", "Weber Master-Touch GBS E-5750"]],
  ["cortes-de-carne", "carne-de-ternera-vs-vaca-vieja-diferencias", "ternera vs vaca vieja carne", "Ternera vs Novillo vs Vaca Madura: Diferencias de Textura y Sabor", ["Lodge L10SK3", "Sal Maldon Original"]],
  ["cortes-de-carne", "que-es-el-corte-matambre-de-res", "qué es el matambre de res", "Qué es el Matambre de Res y Cómo Tiernizarlo Antes del Fuego", ["Weber Rapidfire Chimenea", "ThermoPro TP19H"]],
  ["cortes-de-carne", "como-descongelar-carne-envasada-al-vacio", "descongelar carne al vacío", "Cómo Descongelar Carne Envasada al Vacío sin Perder Jugos", ["FoodSaver VS3190", "ThermoPro TP19H"]],

  // I2: punto-coccion-tecnicas (24)
  ["punto-coccion-tecnicas", "tabla-temperaturas-internas-carne-res", "temperaturas internas carne de res", "Tabla de Temperaturas Internas de la Carne: Azul, Jugoso y Medio", ["ThermoWorks Thermapen ONE", "ThermoPro TP19H"]],
  ["punto-coccion-tecnicas", "que-es-el-reverse-sear-sellado-inverso", "qué es el reverse sear", "Qué es el Reverse Sear (Sellado Inverso) y Cuándo Aplicarlo", ["MEATER Pro", "Lodge L10SK3"]],
  ["punto-coccion-tecnicas", "por-que-reposar-la-carne-despues-de-asar", "reposar carne después de asar", "Por Qué y Cuántos Minutos Reposar la Carne Antes de Cortarla", ["John Boos Maple R03", "ThermoPro TP19H"]],
  ["punto-coccion-tecnicas", "cuando-salar-la-carne-antes-o-despues", "cuándo salar la carne", "Cuándo Salar la Carne: Salmuera Seca (Dry Brine) vs Sal en Escamas", ["Sal Maldon Original", "Teakhaus End Grain"]],
  ["punto-coccion-tecnicas", "como-lograr-reaccion-maillard-costra-carne", "reacción de maillard en carne", "Reacción de Maillard: Cómo Conseguir Costra Dorada sin Pasar el Centro", ["Lodge L10SK3", "De Buyer Mineral B"]],
  ["punto-coccion-tecnicas", "como-sellar-carne-en-sarten-hierro-fundido", "cómo sellar carne en sartén hierro fundido", "Cómo Sellar un Bife Perfecto en Sartén de Hierro Fundido Paso a Paso", ["Lodge L10SK3", "ThermoPro TP19H"]],
  ["punto-coccion-tecnicas", "atemperar-carne-antes-de-cocinar-mito-o-realidad", "atemperar carne antes de asar", "Atemperar la Carne Antes de Asar: Cuánto Tiempo Sirve de Verdad", ["ThermoPro TP19H", "Teakhaus End Grain"]],
  ["punto-coccion-tecnicas", "metodo-basting-mantequilla-ajo-romero", "basting mantequilla carne", "Técnica Basting con Mantequilla, Ajo y Romero para Bifes Gruesos", ["Lodge L10SK3", "Le Creuset Signature Skillet"]],
  ["punto-coccion-tecnicas", "guia-coccion-sous-vide-carne-tiempos-temperaturas", "tiempos y temperaturas sous vide carne", "Guía de Tiempos y Temperaturas Sous Vide para Bifes, Ribeye y Costillar", ["Anova Precision Cooker 3.0", "FoodSaver VS3190"]],
  ["punto-coccion-tecnicas", "como-hacer-smash-burger-perfecta-costra", "cómo hacer smash burger perfecta", "Cómo Hacer una Smash Burger con Bordes Crujientes en Casa", ["Lodge LGPR3", "Blackstone 22-Inch Tabletop"]],
  ["punto-coccion-tecnicas", "coccion-carryover-cuantos-grados-sube-carne", "cocción residual carryover carne", "Cocción Residual (Carryover): Cuántos Grados Sube la Carne al Reposar", ["MEATER Pro", "ThermoWorks Thermapen ONE"]],
  ["punto-coccion-tecnicas", "errores-comunes-al-asar-carne-en-parrilla", "errores al asar carne parrilla", "9 Errores que Secan Tu Carne en la Parrilla (y Cómo Evitarlos)", ["ThermoPro TP19H", "OXO Good Grips Pinzas"]],
  ["punto-coccion-tecnicas", "como-cocinar-tomahawk-1kg-sin-quemarlo", "cómo cocinar un tomahawk", "Cómo Cocinar un Tomahawk de 1 kg Paso a Paso (Parrilla y Horno)", ["MEATER Pro", "Weber Master-Touch GBS E-5750"]],
  ["punto-coccion-tecnicas", "como-cocinar-wagyu-sin-arruinar-grasa", "cómo cocinar carne wagyu", "Cómo Cocinar Bife Wagyu BMS 8-9 Sin Derretir Toda Su Grasa", ["Lodge L10SK3", "Sal Maldon Original"]],
  ["punto-coccion-tecnicas", "cuantas-veces-dar-vuelta-la-carne-parrilla", "cuántas veces voltear la carne", "¿Dar Vuelta la Carne Una Sola Vez o Cada Minuto? Qué Dice la Ciencia", ["OXO Good Grips Pinzas", "ThermoPro TP19H"]],
  ["punto-coccion-tecnicas", "como-saber-punto-de-la-carne-sin-termometro", "punto de la carne sin termómetro", "Por Qué la Prueba de la Mano Falla y Cómo Acertar el Punto Exacto", ["ThermoPro TP19H", "ThermoWorks Thermapen ONE"]],
  ["punto-coccion-tecnicas", "que-aceite-usar-para-sellar-carne-punto-humo", "mejor aceite para sellar carne", "Qué Aceite Usar para Sellar Carne a Alta Temperatura (Punto de Humo)", ["Lodge L10SK3", "De Buyer Mineral B"]],
  ["punto-coccion-tecnicas", "como-hacer-carne-a-la-sal-en-parrilla", "carne a la sal parrilla", "Cómo Preparar Cortes Gruesos a la Sal en Parrilla o Kamado", ["Kamado Joe Classic III", "Sal Maldon Original"]],
  ["punto-coccion-tecnicas", "como-ahumar-costillar-res-metodo-3-2-1", "ahumar costillar de res", "Cómo Ahumar Costillar de Res a Baja Temperatura Hasta Que Se Deshaga", ["Traeger Pro 575", "ThermoPro TP829"]],
  ["punto-coccion-tecnicas", "sellado-directo-sobre-brasas-caveman-steak", "caveman steak sobre brasas", "Técnica Caveman Steak: Asar la Carne Directamente Sobre el Carbón", ["Fogo Super Premium Lump", "RAPICCA Guantes Ignífugos"]],
  ["punto-coccion-tecnicas", "como-sellar-carne-con-soplete-despues-sous-vide", "sellar carne con soplete", "Cómo Sellar Carne Sous Vide con Soplete Sin Sabor a Gas", ["Bernzomatic TS8000", "Anova Precision Cooker 3.0"]],
  ["punto-coccion-tecnicas", "que-hacer-cuando-la-carne-suelta-agua-sarten", "por qué la carne suelta agua", "Por Qué la Carne Se Hierve en la Sartén y Cómo Lograr Dorado Seco", ["Lodge L10SK3", "ThermoPro TP30"]],
  ["punto-coccion-tecnicas", "como-marcar-cuadricula-diamante-parrilla", "marcar cuadrícula carne parrilla", "Cómo Lograr Marcas de Parrilla en Diamante como en Steakhouse", ["Lodge L8SGP3", "Weber Spirit E-325s"]],
  ["punto-coccion-tecnicas", "recalentar-carne-asada-sin-secarla", "recalentar carne asada sin secarla", "Cómo Recalentar Carne Asada al Día Siguiente Sin Pasarla de Punto", ["Anova Precision Cooker 3.0", "Lodge L10SK3"]],

  // I3: maduracion-razas-calidad (20)
  ["maduracion-razas-calidad", "que-es-la-maduracion-en-seco-dry-aged-21-dias", "maduración en seco 21 días", "Qué es la Maduración en Seco (Dry-Aged) de 21 Días y Qué Cambia", ["FoodSaver VS3190", "ThermoPro TP19H"]],
  ["maduracion-razas-calidad", "maduracion-en-seco-vs-maduracion-humeda", "dry aged vs wet aged diferencias", "Dry-Aged vs Wet-Aged: Diferencias en Sabor, Merma y Textura", ["FoodSaver VS3190", "Victorinox Fibrox 20 cm"]],
  ["maduracion-razas-calidad", "ganado-angus-vs-hereford-diferencias", "angus vs hereford carne", "Angus vs Hereford: Comparativa de Marmoleo, Sabor y Terneza", ["Lodge L10SK3", "Sal Maldon Original"]],
  ["maduracion-razas-calidad", "que-significa-wagyu-bms-8-9-escala", "qué significa wagyu bms 8-9", "Qué Significa Wagyu BMS 8-9: Guía Completa de la Escala Japonesa", ["Lodge L10SK3", "Sal Maldon Original"]],
  ["maduracion-razas-calidad", "clasificacion-usda-prime-choice-select", "usda prime vs choice vs select", "USDA Prime vs Choice vs Select: Cómo Leer la Clasificación Americana", ["ThermoPro TP19H", "Weber Master-Touch GBS E-5750"]],
  ["maduracion-razas-calidad", "que-es-el-marmoleo-de-la-carne-y-por-que-importa", "qué es el marmoleo de la carne", "Qué es el Marmoleo (Grasa Intramuscular) y Cómo Evaluarlo al Comprar", ["Victorinox Fibrox 20 cm", "Lodge L10SK3"]],
  ["maduracion-razas-calidad", "alimentacion-a-grano-vs-pastura-carne", "carne alimentada a grano vs pastura", "Ganado Alimentado con Grano (180+ Días) vs Pastura: Sabor y Grasa", ["Lodge L10SK3", "Weber Master-Touch GBS E-5750"]],
  ["maduracion-razas-calidad", "que-es-la-trazabilidad-ganadera-en-carne", "trazabilidad ganadera carne", "Qué es la Trazabilidad por Lote en Carnes de Ganadería Propia", ["FoodSaver VS3190", "ThermoPro TP19H"]],
  ["maduracion-razas-calidad", "cuantos-dias-madurar-carne-21-vs-45-dias", "maduración 21 días vs 45 días", "Maduración Seca de 21 Días vs 45 y 60 Días: ¿Cuándo Pasa de Sabor?", ["Victorinox Fibrox Deshuesador", "Sal Maldon Original"]],
  ["maduracion-razas-calidad", "wagyu-japones-vs-australiano-vs-americano", "wagyu japonés vs australiano", "Wagyu Japonés A5 vs Australiano vs Americano: Diferencias Reales", ["Lodge L10SK3", "ThermoWorks Thermapen ONE"]],
  ["maduracion-razas-calidad", "diferencia-kobe-vs-wagyu-autenticidad", "diferencia entre kobe y wagyu", "Diferencia Entre Carne Kobe y Wagyu: Requisitos de Denominación", ["Lodge L10SK3", "Sal Maldon Original"]],
  ["maduracion-razas-calidad", "como-elegir-buena-carne-en-carniceria-color-grasa", "cómo elegir buena carne res", "Cómo Reconocer un Buen Corte por el Color de la Grasa y Firmeza", ["John Boos Maple R03", "Victorinox Fibrox 20 cm"]],
  ["maduracion-razas-calidad", "por-que-la-carne-al-vacio-sale-mas-oscura", "carne al vacío color oscuro", "Por Qué la Carne al Vacío Se Ve Más Oscura y Cómo Oxigenarla Bien", ["FoodSaver VS3190", "Teakhaus End Grain"]],
  ["maduracion-razas-calidad", "que-es-la-carne-bos-taurus-vs-bos-indicus", "bos taurus vs bos indicus carne", "Bos Taurus (Angus/Hereford) vs Bos Indicus: Impacto en la Terneza", ["Lodge L10SK3", "ThermoPro TP19H"]],
  ["maduracion-razas-calidad", "se-puede-hacer-dry-aging-en-casa-bolsas-umaidry", "dry aging en casa bolsas", "¿Se Puede Madurar Carne en Seco en Casa? Qué Funciona y Riesgos", ["FoodSaver VS3190", "ThermoPro TP19H"]],
  ["maduracion-razas-calidad", "cuanto-dura-carne-vacio-refrigerador-congelador", "cuánto dura carne al vacío", "Cuánto Dura la Carne Envasada al Vacío en Nevera y Congelador", ["FoodSaver VS3190", "FoodSaver Rollos 28 cm"]],
  ["maduracion-razas-calidad", "que-es-el-jugo-rojo-de-la-carne-mioglobina", "jugo rojo carne es sangre", "El Jugo Rojo del Bife No Es Sangre: Qué es la Mioglobina", ["John Boos Maple R03", "ThermoPro TP19H"]],
  ["maduracion-razas-calidad", "razas-bovinas-mas-apreciadas-en-parrilla", "mejores razas de ganado para carne", "Las 7 Razas Bovinas Más Apreciadas del Mundo para la Parrilla", ["Weber Master-Touch GBS E-5750", "Lodge L10SK3"]],
  ["maduracion-razas-calidad", "beneficios-comer-carne-calidad-proteina-hierro", "valor nutricional carne angus", "Perfil Nutricional de la Carne Angus de Alta Calidad y Grasa Oleica", ["Anova Precision Cooker 3.0", "Lodge L10SK3"]],
  ["maduracion-razas-calidad", "como-conservar-corte-fresco-antes-del-asado", "conservar carne antes del asado", "Cómo Guardar Tus Cortes 48 Horas Antes del Asado para Mejor Costra", ["Teakhaus End Grain", "Sal Maldon Original"]],

  // I4: fuego-y-parrilla (24)
  ["fuego-y-parrilla", "como-encender-carbon-sin-liquido-inflamable", "cómo encender carbón sin líquido", "Cómo Encender Carbón Rápido Sin Líquido Inflamable ni Mal Olor", ["Weber Rapidfire Chimenea", "Weber Lighter Cubes"]],
  ["fuego-y-parrilla", "fuego-directo-vs-indirecto-dos-zonas", "fuego directo e indirecto parrilla", "Manejo de Dos Zonas de Calor (Fuego Directo e Indirecto) en Parrilla", ["Weber Master-Touch GBS E-5750", "SnS Grills Slow 'N Sear Deluxe"]],
  ["fuego-y-parrilla", "como-curar-sarten-de-hierro-fundido", "cómo curar sartén hierro fundido", "Cómo Curar una Sartén de Hierro Fundido Paso a Paso (Seasoning)", ["Lodge L10SK3", "Victoria Skillet 25 cm"]],
  ["fuego-y-parrilla", "como-limpiar-sarten-hierro-fundido-sin-quitar-curado", "limpiar sartén hierro fundido", "Cómo Limpiar y Quitar Óxido de una Sartén de Hierro Fundido", ["Lodge L10SK3", "OXO Good Grips Pinzas"]],
  ["fuego-y-parrilla", "lena-vs-carbon-vegetal-para-asado", "leña vs carbón para parrilla", "Leña vs Carbón Vegetal: Cuándo Usar Cada Uno y Qué Maderas Elegir", ["Fogo Super Premium Lump", "Weber Wood Chunks Hickory"]],
  ["fuego-y-parrilla", "como-controlar-temperatura-en-kamado-ventilas", "controlar temperatura en kamado", "Cómo Regular las Ventilas de un Kamado para 110 °C o 350 °C", ["Kamado Joe Classic III", "Inkbird IBT-4XS"]],
  ["fuego-y-parrilla", "cuanto-carbon-usar-segun-kilos-de-carne", "cuánto carbón usar para asado", "Cuánto Carbón Calcular Según los Kilos de Carne y Duración del Asado", ["Fogo Super Premium Lump", "Weber Briquetas 8 kg"]],
  ["fuego-y-parrilla", "como-evitar-llamaradas-grasa-en-parrilla", "evitar llamaradas en parrilla", "Cómo Controlar Llamaradas de Grasa Sin Quemar la Carne", ["Weber Master-Touch GBS E-5750", "OXO Good Grips Pinzas"]],
  ["fuego-y-parrilla", "como-limpiar-rejillas-parrilla-antes-y-despues", "cómo limpiar rejillas parrilla", "Cómo Limpiar Rejillas de Hierro y Acero Inoxidable Sin Dañarlas", ["Grillart Bristle-Free", "RAPICCA Guantes Ignífugos"]],
  ["fuego-y-parrilla", "metodo-serpiente-minion-ahumar-en-kettle", "método serpiente carbón weber", "Método Serpiente y Minion: Cómo Ahumar 10 Horas en una Parrilla Kettle", ["Weber Original Kettle E-5730", "Weber Briquetas 8 kg"]],
  ["fuego-y-parrilla", "que-madera-usar-para-ahumar-carne-res", "qué madera usar para ahumar res", "Guía de Maderas para Ahumar Carne de Res: Roble, Nogal, Quebracho y Frutales", ["Weber Wood Chunks Hickory", "Traeger Signature Blend"]],
  ["fuego-y-parrilla", "humo-azul-vs-humo-blanco-espeso-ahumado", "humo azul vs humo blanco ahumar", "Humo Azul Limpio vs Humo Blanco Amargo: La Clave del Buen Ahumado", ["Traeger Pro 575", "Kamado Joe Classic III"]],
  ["fuego-y-parrilla", "como-apagar-carbon-y-reutilizarlo-seguro", "apagar y reutilizar carbón", "Cómo Apagar las Brasas de Forma Segura y Reutilizar el Carbón Sobrante", ["Weber Master-Touch GBS E-5750", "RAPICCA Guantes Ignífugos"]],
  ["fuego-y-parrilla", "mantenimiento-parrilla-gas-limpiar-quemadores", "limpiar quemadores parrilla gas", "Mantenimiento Anual de Parrillas a Gas: Quemadores, Flavorizers y Fugas", ["Weber Spirit E-325s", "Grillart Bristle-Free"]],
  ["fuego-y-parrilla", "altura-ideal-de-la-parrilla-sobre-brasas", "altura ideal parrilla sobre brasas", "Qué Altura Debe Tener la Parrilla Sobre las Brasas (Prueba de los 5 Segundos)", ["Tepro Toronto Click", "ThermoPro TP30"]],
  ["fuego-y-parrilla", "como-afilar-cuchillos-carne-piedra-y-chaira", "cómo afilar cuchillos de carne", "Cómo Usar la Chaira y la Piedra de Afilar para Mantener Filo de Carnicero", ["Shapton Kuromaku 1000", "Victorinox Chaira Acero"]],
  ["fuego-y-parrilla", "como-cuidar-tabla-de-madera-aceite-mineral", "cuidar tabla de cortar madera", "Cómo Hidratar y Desinfectar Tablas de Madera de Teca y Arce", ["John Boos Maple R03", "Teakhaus End Grain"]],
  ["fuego-y-parrilla", "carbon-de-marabu-cubano-por-que-dura-mas", "carbón de marabú ventajas", "Carbón de Marabú y Quebracho Blanco: Por Qué Duran Más que el Común", ["Fogo Super Premium Lump", "Kamado Joe Big Block"]],
  ["fuego-y-parrilla", "como-hacer-parrilla-en-departamento-sin-humo", "hacer parrilla en departamento sin humo", "Cómo Asar Carne en Departamento o Balcón Minimizando el Humo", ["Ninja Foodi Grill AG301", "Lodge L10SK3"]],
  ["fuego-y-parrilla", "que-hacer-si-se-apaga-el-carbon-a-mitad-asado", "se apaga el carbón durante asado", "Cómo Reactivar Brasas Que Pierden Fuerza a Mitad del Asado", ["Weber Rapidfire Chimenea", "Looftlighter Original"]],
  ["fuego-y-parrilla", "parrilla-con-tapa-vs-parrilla-abierta-argentina", "parrilla con tapa vs abierta", "Parrilla con Tapa (Kettle/Kamado) vs Parrilla Abierta Tradicional", ["Weber Master-Touch GBS E-5750", "Tepro Toronto Click"]],
  ["fuego-y-parrilla", "como-proteger-parrilla-de-la-brisa-marina-oxido", "proteger parrilla brisa marina óxido", "Cómo Evitar la Corrosión en Parrillas Cerca del Mar (Playa y Costa)", ["Weber Funda Premium 57 cm", "Napoleon Rogue 425"]],
  ["fuego-y-parrilla", "como-usar-deflector-calor-en-kamado", "deflector de calor kamado uso", "Cómo Usar el Deflector de Calor en Kamado para Cocciones Lentas", ["Kamado Joe Classic III", "Monolith Classic Pro 2.0"]],
  ["fuego-y-parrilla", "como-calibrar-termometro-carne-hielo-agua", "calibrar termómetro de carne", "Cómo Verificar y Calibrar tu Termómetro de Carne en 2 Minutos", ["ThermoPro TP19H", "ThermoWorks Thermapen ONE"]],

  // I5: salsas-guarniciones (20)
  ["salsas-guarniciones", "receta-chimichurri-argentino-autentico", "receta chimichurri auténtico", "Chimichurri Clásico para Parrilla: Proporciones Exactas y Reposo", ["Victorinox Fibrox 20 cm", "John Boos Maple R03"]],
  ["salsas-guarniciones", "salsa-criolla-peruana-para-carnes-parrilla", "salsa criolla peruana parrilla", "Salsa Criolla Peruana Crujiente para Acompañar Cortes a la Brasa", ["Victorinox Fibrox 20 cm", "Teakhaus End Grain"]],
  ["salsas-guarniciones", "mantequilla-compuesta-ajo-asado-hierbas-bife", "mantequilla compuesta para bife", "Mantequilla Compuesta de Ajo Asado y Romero para Terminar Bifes", ["Lodge L10SK3", "Sal Maldon Original"]],
  ["salsas-guarniciones", "como-hacer-papas-amarillas-fritas-crujientes", "papas amarillas fritas crujientes", "Papas Amarillas Fritas de Steakhouse: Doble Cocción sin Deshacerse", ["ThermoPro TP19H", "Lodge EC6D43 Esmaltada"]],
  ["salsas-guarniciones", "vegetales-a-la-parrilla-tiempos-portobellos-esparragos", "vegetales a la parrilla tiempos", "Vegetales a la Parrilla: Tiempos Exactos para Portobellos, Espárragos y Zucchini", ["OXO Good Grips Pinzas", "Lodge LDP3 Reversible"]],
  ["salsas-guarniciones", "portobellos-a-la-parrilla-marinados", "portobellos a la parrilla receta", "Portobellos a la Parrilla Marinados con Ajo, Tomillo y Aceite de Oliva", ["Lodge L8SGP3", "OXO Good Grips Pinzas"]],
  ["salsas-guarniciones", "pure-artesanal-de-yuca-cremoso-guarnicion", "puré de yuca cremoso receta", "Puré Artesanal de Yuca Cremoso: Guarnición Ideal para Cortes Grasos", ["Lodge EC6D43 Esmaltada", "Victorinox Fibrox 20 cm"]],
  ["salsas-guarniciones", "camotes-fritos-crujientes-sin-ablandarse", "camotes fritos crujientes truco", "Truco para Camotes Fritos Crujientes por Fuera y Dulces por Dentro", ["ThermoPro TP19H", "OXO Good Grips Pinzas"]],
  ["salsas-guarniciones", "salsa-a-la-pimienta-verde-negra-pepper-steak", "salsa a la pimienta para carne", "Salsa a la Pimienta Negra Machacada para Pepper Steak de Restaurante", ["Lodge L10SK3", "Le Creuset Signature Skillet"]],
  ["salsas-guarniciones", "risotto-cremoso-de-setas-para-ribeye", "risotto de setas para carne", "Cómo Hacer un Risotto Cremoso de Setas para Acompañar Ribeye", ["Le Creuset Cocotte 24 cm", "Staub Cocotte 24 cm"]],
  ["salsas-guarniciones", "mermelada-de-tocino-para-hamburguesas-angus", "mermelada de tocino receta", "Mermelada de Tocino Artesanal para Hamburguesas Ganaderas", ["Lodge L10SK3", "Lodge LGPR3"]],
  ["salsas-guarniciones", "salsa-bbq-casera-ahumada-costillas", "salsa bbq casera ahumada", "Salsa BBQ Casera Equilibrada para Glasear Costillas y Hamburguesas", ["Traeger Pro 575", "Lodge EC6D43 Esmaltada"]],
  ["salsas-guarniciones", "aji-parrillero-peruano-cremoso-receta", "ají parrillero peruano receta", "Ají Parrillero Peruano de Huacatay y Ají Amarillo para Asados", ["Victorinox Fibrox 20 cm", "Teakhaus End Grain"]],
  ["salsas-guarniciones", "pan-de-masa-madre-tostado-a-la-brasa", "pan masa madre a la parrilla", "Cómo Tostar Pan de Masa Madre a la Brasa con Aceite y Ajo", ["Weber Master-Touch GBS E-5750", "OXO Good Grips Pinzas"]],
  ["salsas-guarniciones", "ensalada-fresca-para-cortar-grasa-carnes", "ensaladas para acompañar carne asada", "Ensaladas Frescas y Vinagretas Ácidas que Equilibran Cortes Marmoleados", ["Victorinox Fibrox 20 cm", "Teakhaus End Grain"]],
  ["salsas-guarniciones", "papas-panaderas-con-tocino-y-esparragos", "papas panaderas para carne", "Papas Panaderas Doradas en Hierro Fundido para Acompañar Lomo", ["Lodge L10SK3", "Victoria Skillet 25 cm"]],
  ["salsas-guarniciones", "rubs-secos-especias-para-res-spg", "rub spg para carne de res", "El Rub SPG (Sal, Pimienta y Ajo) y Mezclas Secas para Brisket y Costillas", ["Sal Maldon Original", "Traeger Pro 575"]],
  ["salsas-guarniciones", "aros-de-cebolla-crujientes-para-hamburguesa", "aros de cebolla crujientes", "Cómo Hacer Aros de Cebolla Crujientes para Hamburguesa 20sobre20", ["ThermoPro TP19H", "Lodge EC6D43 Esmaltada"]],
  ["salsas-guarniciones", "salsa-de-hongos-trufada-para-fettuccine", "salsa de hongos y trufa pasta", "Salsa Cremosa de Setas, Parmigiano Reggiano y Trufa para Pastas", ["Le Creuset Signature Skillet", "Staub Sartén Hierro 26 cm"]],
  ["salsas-guarniciones", "chorizos-y-morcilla-a-la-parrilla-sin-reventar", "asar chorizos y morcilla sin reventar", "Cómo Asar Chorizos Artesanales y Morcilla Sin Que Se Revienten", ["OXO Good Grips Pinzas", "Weber Master-Touch GBS E-5750"]],

  // I6: cocina-peruana-fuego (22)
  ["cocina-peruana-fuego", "lomo-saltado-flambeado-secreto-wok", "lomo saltado secreto ahumado", "Secretos del Lomo Saltado Ahumado de Restaurante (Fuego Alto y Jugo)", ["De Buyer Mineral B", "ThermoPro TP30"]],
  ["cocina-peruana-fuego", "costillar-angus-salsa-de-seco-coccion-lenta", "costillar en salsa de seco", "Costillar Angus en Salsa de Seco a Cocción Lenta: Técnica Peruana", ["Le Creuset Cocotte 24 cm", "Lodge EC6D43 Esmaltada"]],
  ["cocina-peruana-fuego", "tacu-tacu-dorado-crujiente-en-hierro-fundido", "cómo hacer tacu tacu crujiente", "Cómo Lograr un Tacu Tacu Dorado y Cremoso en Sartén de Hierro", ["Lodge L10SK3", "De Buyer Mineral B"]],
  ["cocina-peruana-fuego", "pulpo-a-la-parrilla-tierno-sin-quedar-duro", "pulpo a la parrilla tierno", "Cómo Cocinar Pulpo a la Parrilla Tierno por Dentro y Dorado por Fuera", ["ThermoPro TP19H", "Weber Master-Touch GBS E-5750"]],
  ["cocina-peruana-fuego", "anticuchos-de-corazon-marinado-aji-panca", "anticuchos peruanos marinado", "Anticuchos Peruanos a la Brasa: Marinado de Ají Panca y Fuego Vivo", ["Fogo Super Premium Lump", "OXO Good Grips Pinzas"]],
  ["cocina-peruana-fuego", "carpaccio-de-ternera-angus-corte-fino", "carpaccio de ternera angus", "Cómo Preparar Carpaccio de Ternera Angus en Láminas Finas en Casa", ["Victorinox Fibrox Slicing 30 cm", "FoodSaver VS3190"]],
  ["cocina-peruana-fuego", "arroz-chaufa-al-wok-con-glaseado-coreano", "arroz chaufa al wok fuego alto", "Arroz Chaufa al Wok con Chicharrón Crujiente y Toque Ahumado", ["De Buyer Mineral B", "ThermoPro TP30"]],
  ["cocina-peruana-fuego", "sal-de-maras-vs-sal-maldon-en-parrilla", "sal de maras vs sal maldon", "Sal Rosada de Maras Peruana vs Sal Maldon en Escamas para Parrilla", ["Sal Maldon Original", "Sal de Maras Rosada Peruana"]],
  ["cocina-peruana-fuego", "carbon-de-algarrobo-peruano-en-parrilla", "carbón de algarrobo peruano", "Carbón de Algarrobo Peruano: Aroma, Calor y Cómo Combinarlo", ["Weber Rapidfire Chimenea", "Fogo Super Premium Lump"]],
  ["cocina-peruana-fuego", "salmon-a-la-parrilla-sin-que-se-pegue", "salmón a la parrilla sin pegarse", "Cómo Asar Salmón a la Parrilla con Piel Crujiente Sin Que Se Pegue", ["Lodge LDP3 Reversible", "ThermoPro TP19H"]],
  ["cocina-peruana-fuego", "pollo-a-la-parrilla-jugoso-temperatura-interna", "pollo a la parrilla jugoso", "Filete de Pierna de Pollo a la Parrilla: Marinado y Punto Exacto (74 °C)", ["ThermoPro TP19H", "Weber Spirit E-325s"]],
  ["cocina-peruana-fuego", "crocante-de-manzana-al-pisco-caramelo-salado", "crocante de manzana al pisco", "Crocante de Manzana al Pisco y Canela: El Postre Perfecto Tras la Brasa", ["Lodge L10SK3", "Le Creuset Signature Skillet"]],
  ["cocina-peruana-fuego", "creme-brulee-arroz-con-leche-caramelo-flameado", "crème brûlée de arroz con leche", "Crème Brûlée de Arroz con Leche Peruano: Cómo Flamear el Caramelo", ["Iwatani PRO2 Butane Torch", "Bernzomatic TS8000"]],
  ["cocina-peruana-fuego", "arroz-con-choclo-peruano-graneado", "arroz con choclo peruano", "Cómo Hacer Arroz con Choclo Peruano Graneado para Lomo Saltado y Carnes", ["Lodge EC6D43 Esmaltada", "ThermoPro TP19H"]],
  ["cocina-peruana-fuego", "aji-amarillo-en-carnes-y-salsas-parrilleras", "ají amarillo en carnes parrilla", "Usos del Ají Amarillo Peruano en Marinados, Salsas y Saltados", ["Victorinox Fibrox 20 cm", "De Buyer Mineral B"]],
  ["cocina-peruana-fuego", "chicha-de-jora-en-cocciones-lentas-de-res", "chicha de jora en carne de res", "Cómo Potenciar Costillares y Estofados de Res con Chicha de Jora", ["Staub Cocotte 24 cm", "Lodge EC6D43 Esmaltada"]],
  ["cocina-peruana-fuego", "hamburguesa-peruana-con-palta-platano-frito", "hamburguesa con palta y plátano frito", "La Hamburguesa Peruana Gourmet: Carne Angus, Palta Hass y Plátano Frito", ["Lodge LGPR3", "KitchenAid KSMMGA Metálica"]],
  ["cocina-peruana-fuego", "enrollados-de-cuadril-de-ternera-entrada", "enrollados de cuadril de ternera", "Enrollados de Cuadril de Ternera en Salsa: Entrada Parrillera Paso a Paso", ["Victorinox Fibrox 20 cm", "Lodge L10SK3"]],
  ["cocina-peruana-fuego", "pepper-steak-con-lomo-fino-peruano", "pepper steak lomo fino", "Pepper Steak con Lomo Fino de Ternera, Espárragos y Tocino", ["Lodge L10SK3", "ThermoWorks Thermapen ONE"]],
  ["cocina-peruana-fuego", "parrilla-peruana-vs-asado-argentino-diferencias", "parrilla peruana vs asado argentino", "Parrilla Peruana vs Asado Argentino: Cortes, Carbón y Acompañamientos", ["Weber Master-Touch GBS E-5750", "Fogo Super Premium Lump"]],
  ["cocina-peruana-fuego", "guia-ganaderia-angus-en-peru-evolucion", "ganadería angus en perú", "Cómo Evolucionó la Crianza de Ganado Angus y Hereford de Alta Gama en Perú", ["FoodSaver VS3190", "Teakhaus End Grain"]],
  ["cocina-peruana-fuego", "que-es-el-wok-hei-en-cocina-peruana-chifa", "qué es el wok hei lomo saltado", "Qué es el Wok Hei y Cómo Lograrlo en Lomo Saltado y Chaufa", ["De Buyer Mineral B", "ThermoPro TP30"]],

  // I7: punta-hermosa-sur-chico (14)
  ["punta-hermosa-sur-chico", "donde-comer-carnes-y-parrillas-en-punta-hermosa", "dónde comer carnes en punta hermosa", "Dónde Comer Carnes y Parrillas en Punta Hermosa (Ruta Km 41.5)", ["Weber Go-Anywhere Carbón", "ThermoPro TP19H"]],
  ["punta-hermosa-sur-chico", "que-hacer-en-punta-hermosa-fin-de-semana", "qué hacer en punta hermosa", "Qué Hacer en Punta Hermosa un Fin de Semana: Playas, Surf y Gastronomía", ["Weber Smokey Joe Premium", "OXO Good Grips Pinzas"]],
  ["punta-hermosa-sur-chico", "mejores-playas-de-punta-hermosa-sur-chico", "playas de punta hermosa lima", "Guía de Playas de Punta Hermosa: Caballeros, Señoritas, La Isla y El Silencio", ["Weber Go-Anywhere Carbón", "RAPICCA Guantes Ignífugos"]],
  ["punta-hermosa-sur-chico", "como-llegar-a-punta-hermosa-desde-lima", "cómo llegar a punta hermosa desde lima", "Cómo Llegar a Punta Hermosa desde Lima (Panamericana Sur y Horarios)", ["Weber Traveler", "Weber Q 1200"]],
  ["punta-hermosa-sur-chico", "ruta-gastronomica-del-sur-chico-km-40-45", "ruta gastronómica sur chico lima", "Ruta Gastronómica del Sur Chico (Km 40 al Km 45): Qué Probar Todo el Año", ["Lodge L10SK3", "MEATER Plus"]],
  ["punta-hermosa-sur-chico", "cenas-corporativas-y-eventos-en-punta-hermosa", "eventos y cenas corporativas punta hermosa", "Cómo Organizar Almuerzos Corporativos y Celebraciones en Punta Hermosa", ["Teakhaus End Grain", "Tramontina Churrasco Jumbo"]],
  ["punta-hermosa-sur-chico", "verano-en-punta-hermosa-plan-playa-y-parrilla", "verano en punta hermosa plan", "Plan de Verano en Punta Hermosa: Mañana de Olas y Tarde de Parrilla", ["Weber Go-Anywhere Carbón", "ThermoPro TP19H"]],
  ["punta-hermosa-sur-chico", "punta-hermosa-en-invierno-por-que-visitar", "punta hermosa en invierno qué hacer", "Punta Hermosa Fuera de Temporada: Calma, Olas Limpias y Buena Mesa", ["Lodge EC6D43 Esmaltada", "Sal Maldon Original"]],
  ["punta-hermosa-sur-chico", "guia-parrilla-en-casa-de-playa-sur-chico", "parrilla en casa de playa sur chico", "Checklist para Organizar una Parrilla en Casa de Playa del Sur Chico", ["Weber Master-Touch GBS E-5750", "Weber Rapidfire Chimenea"]],
  ["punta-hermosa-sur-chico", "mejores-horarios-para-reservar-restaurantes-sur-chico", "reservar restaurantes punta hermosa", "Mejores Horarios para Ir a Comer a Punta Hermosa Sin Tráfico ni Espera", ["ThermoPro TP19H", "OXO Good Grips Pinzas"]],
  ["punta-hermosa-sur-chico", "donde-comprar-cortes-angus-al-vacio-lima-sur", "cortes angus al vacío lima sur", "Dónde Conseguir Cortes Angus Empacados al Vacío en Lima y el Sur Chico", ["FoodSaver VS3190", "Lodge L10SK3"]],
  ["punta-hermosa-sur-chico", "historia-surf-y-cultura-en-punta-hermosa", "surf en punta hermosa playas", "Cultura Surf en Punta Hermosa: Picos Famosos y Ambiente Costero", ["Weber Smokey Joe Premium", "Weber Q 1200"]],
  ["punta-hermosa-sur-chico", "planes-en-pareja-atardecer-y-cena-punta-hermosa", "planes en pareja punta hermosa", "Plan Romántico en Punta Hermosa: Atardecer Frente al Mar y Cena de Carnes", ["Le Creuset Signature Skillet", "Sal Maldon Original"]],
  ["punta-hermosa-sur-chico", "viaje-familiar-a-punta-hermosa-con-ninos", "punta hermosa con niños plan familiar", "Punta Hermosa en Familia: Playas Tranquilas y Dónde Almorzar con Niños", ["Ninja Foodi Grill AG301", "Tramontina Polywood"]],

  // I8: maridaje-bebidas (16)
  ["maridaje-bebidas", "que-vino-combina-con-bife-de-chorizo-y-ribeye", "qué vino combina con bife de chorizo", "Qué Vino Elegir para Bife de Chorizo y Ribeye (Malbec vs Cabernet)", ["Victorinox Fibrox 20 cm", "Sal Maldon Original"]],
  ["maridaje-bebidas", "maridaje-de-cervezas-con-carnes-a-la-parrilla", "maridaje cerveza y carne asada", "Maridaje de Cervezas y Parrilla: Lager, IPA y Tostadas Según el Corte", ["Weber Master-Touch GBS E-5750", "OXO Good Grips Pinzas"]],
  ["maridaje-bebidas", "que-beber-con-wagyu-bms-8-9-para-limpiar-paladar", "maridaje carne wagyu", "Qué Vino o Bebida Marida Mejor con Carne Wagyu BMS 8-9", ["Lodge L10SK3", "Sal Maldon Original"]],
  ["maridaje-bebidas", "maridaje-picana-y-entrana-vinos-tintos", "vino para picaña y entraña", "Mejores Vinos para Picaña y Entraña: Syrah, Tannat y Carmenere", ["Weber Master-Touch GBS E-5750", "ThermoPro TP19H"]],
  ["maridaje-bebidas", "chicha-morada-peruana-artesanal-para-parrilla", "chicha morada artesanal receta", "Chicha Morada Peruana Artesanal: Por Qué Refresca Tan Bien la Parrilla", ["Lodge EC6D43 Esmaltada", "Teakhaus End Grain"]],
  ["maridaje-bebidas", "limonada-con-kion-y-jugos-naturales-asados", "limonada con kion receta", "Limonada con Kion (Jengibre) y Maracuyá Frozen para Días de Brasa", ["Victorinox Fibrox 20 cm", "Teakhaus End Grain"]],
  ["maridaje-bebidas", "bebidas-sin-alcohol-para-acompanar-carnes", "bebidas sin alcohol para carnes", "Mejores Bebidas Sin Alcohol (Cerveza 0.0, Agua con Gas e Infusiones) para Steakhouse", ["Sal Maldon Original", "Lodge L10SK3"]],
  ["maridaje-bebidas", "temperatura-ideal-de-servicio-vino-tinto-verano", "temperatura vino tinto en verano", "A Qué Temperatura Servir el Vino Tinto en un Asado de Verano", ["ThermoPro TP19H", "ThermoPro TP30"]],
  ["maridaje-bebidas", "vino-para-lomo-saltado-y-costillar-en-seco", "vino para lomo saltado", "Qué Vino Acompaña Mejor al Lomo Saltado y al Costillar en Salsa de Seco", ["De Buyer Mineral B", "Le Creuset Cocotte 24 cm"]],
  ["maridaje-bebidas", "maridaje-hamburguesas-angus-cervezas-artesanales", "cerveza para hamburguesa angus", "Qué Cerveza Artesanal Combina Mejor con Hamburguesas Angus y Cheddar", ["Lodge LGPR3", "KitchenAid KSMMGA Metálica"]],
  ["maridaje-bebidas", "cocteles-con-pisco-para-empezar-un-asado", "cócteles con pisco para parrilla", "Chilcano, Pisco Sour y Cócteles Frescos Ideales Antes de la Parrilla", ["Victorinox Fibrox 20 cm", "Sal Maldon Original"]],
  ["maridaje-bebidas", "cafe-espresso-e-infusiones-despues-de-carnes", "café e infusiones después de comer carne", "Espresso, Hierba Luisa con Kion y Digestivos Tras una Parrilla Abundante", ["Le Creuset Signature Skillet", "Sal Maldon Original"]],
  ["maridaje-bebidas", "agua-con-gas-vs-sin-gas-degustacion-carnes", "agua con gas para degustar carne", "Por Qué el Agua con Gas (S.Pellegrino) Limpia el Paladar Entre Cortes", ["Sal Maldon Original", "Lodge L10SK3"]],
  ["maridaje-bebidas", "maridaje-pulpo-y-salmon-a-la-parrilla", "vino para pulpo y salmón a la parrilla", "Vinos Blancos y Rosados con Cuerpo para Pulpo y Salmón a la Brasa", ["Lodge LDP3 Reversible", "ThermoPro TP19H"]],
  ["maridaje-bebidas", "como-decantar-un-tinto-joven-o-reserva-parrilla", "cuándo decantar vino tinto", "Cuándo Conviene Decantar un Vino Tinto Antes de Servir Cortes Madurados", ["Victorinox Fibrox 20 cm", "John Boos Maple R03"]],
  ["maridaje-bebidas", "maridaje-postres-chocolates-y-manzana-al-pisco", "maridaje postres con café y vino", "Cómo Acompañar Brownie, Cheesecake y Crocante de Manzana al Pisco", ["Lodge L10SK3", "Iwatani PRO2 Butane Torch"]],
];

if (TX_SPECS.length !== 150) {
  throw new Error(`TX_SPECS must be 150, got ${TX_SPECS.length}`);
}
if (INFO_SPECS.length !== 170) {
  throw new Error(`INFO_SPECS must be 170, got ${INFO_SPECS.length}`);
}

function addDaysIso(iso, days) {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

// Build raw objects
let idCounter = 1;
const txItems = TX_SPECS.map(([cluster, subtype, slug, kw, title, brands, reqImg, visualBrief]) => ({
  id: idCounter++,
  type: "transactional",
  transactionalSubtype: subtype,
  cluster,
  slug,
  primaryKeyword: kw,
  secondaryKeywords: [
    `${kw} amazon`,
    `${kw} opiniones`,
    `${kw} precio españa latam`,
  ],
  searchIntentSummary: `Análisis comercial en español enfocado en ${kw} con modelos reales verificados en Amazon España y USA.`,
  title,
  metaDescription: `Descubre ${title.toLowerCase()}: análisis técnico, tabla comparativa, pros y contras reales en Amazon España y USA/Latam.`,
  amazonBrandsModels: brands,
  targetWords: "1200-1800",
  minWords: 1100,
  requiresImage: Boolean(reqImg),
  uniqueVisualBrief: visualBrief || null,
  seoStatus: "vault",
  releaseAt: LAUNCH_DATE,
  status: "pending",
  relatedClusterSlugs: [],
}));

const infoItems = INFO_SPECS.map(([cluster, slug, kw, title, brands]) => ({
  id: idCounter++,
  type: "informational",
  transactionalSubtype: null,
  cluster,
  slug,
  primaryKeyword: kw,
  secondaryKeywords: [
    `${kw} guia`,
    `${kw} trucos parrilla`,
    `${kw} consejos`,
  ],
  searchIntentSummary: `Guía informativa en español orientada a resolver ${kw} con pasos prácticos, tabla y recomendación real.`,
  title,
  metaDescription: `Guía completa sobre ${kw}: técnica paso a paso, tiempos y temperaturas exactas, tabla práctica y recomendaciones para tu parrilla.`,
  amazonBrandsModels: brands,
  targetWords: "900-1300",
  minWords: 850,
  requiresImage: false,
  uniqueVisualBrief: null,
  seoStatus: "vault",
  releaseAt: LAUNCH_DATE,
  status: "pending",
  relatedClusterSlugs: [],
}));

// =========================================================================
// SELECT DAY-1 INDEXED WAVE (64 total = 32 TX + 32 INFO, >= 3 per cluster)
// =========================================================================
const txClusters = [...new Set(txItems.map((x) => x.cluster))];
const infoClusters = [...new Set(infoItems.map((x) => x.cluster))];

const day1TxSet = new Set();
// 1. All 20 requiresImage items MUST be Day-1 indexed
for (const item of txItems) {
  if (item.requiresImage) day1TxSet.add(item.slug);
}
// 2. Ensure >= 3 per transactional cluster
for (const c of txClusters) {
  const inC = txItems.filter((x) => x.cluster === c);
  let count = inC.filter((x) => day1TxSet.has(x.slug)).length;
  for (const item of inC) {
    if (count >= 3) break;
    if (!day1TxSet.has(item.slug)) {
      day1TxSet.add(item.slug);
      count++;
    }
  }
}
// 3. Top up Day-1 TX to exactly 32 in round-robin across clusters
let rr = 0;
while (day1TxSet.size < 32) {
  const c = txClusters[rr % txClusters.length];
  const next = txItems.find((x) => x.cluster === c && !day1TxSet.has(x.slug));
  if (next) day1TxSet.add(next.slug);
  rr++;
}

const day1InfoSet = new Set();
// Pick exactly 4 per each of the 8 informational clusters (= 32 INFO, all >= 3!)
for (const c of infoClusters) {
  const inC = infoItems.filter((x) => x.cluster === c);
  for (const item of inC.slice(0, 4)) {
    day1InfoSet.add(item.slug);
  }
}

for (const item of txItems) {
  if (day1TxSet.has(item.slug)) {
    item.seoStatus = "indexed";
    item.releaseAt = LAUNCH_DATE;
  }
}
for (const item of infoItems) {
  if (day1InfoSet.has(item.slug)) {
    item.seoStatus = "indexed";
    item.releaseAt = LAUNCH_DATE;
  }
}

// =========================================================================
// SCHEDULE 256 VAULT ITEMS (Round-Robin alternating TX & INFO, ~2.133/day)
// Prioritize Punta Hermosa / summer topics early in the INFO queue!
// =========================================================================
const vaultTxByCluster = new Map(
  txClusters.map((c) => [c, txItems.filter((x) => x.cluster === c && x.seoStatus === "vault")])
);
const vaultInfoByCluster = new Map(
  infoClusters.map((c) => [c, infoItems.filter((x) => x.cluster === c && x.seoStatus === "vault")])
);

const orderedVaultTx = [];
while (true) {
  let added = false;
  for (const c of txClusters) {
    const arr = vaultTxByCluster.get(c);
    if (arr && arr.length > 0) {
      orderedVaultTx.push(arr.shift());
      added = true;
    }
  }
  if (!added) break;
}

// Start INFO round-robin with punta-hermosa-sur-chico & cortes-de-carne first
const infoOrder = [
  "punta-hermosa-sur-chico",
  "cortes-de-carne",
  "punto-coccion-tecnicas",
  "maduracion-razas-calidad",
  "fuego-y-parrilla",
  "cocina-peruana-fuego",
  "salsas-guarniciones",
  "maridaje-bebidas",
];
const orderedVaultInfo = [];
while (true) {
  let added = false;
  for (const c of infoOrder) {
    const arr = vaultInfoByCluster.get(c);
    if (arr && arr.length > 0) {
      orderedVaultInfo.push(arr.shift());
      added = true;
    }
  }
  if (!added) break;
}

// Interleave TX and INFO cleanly (118 TX + 138 INFO = 256)
const interleavedVault = [];
let ti = 0;
let ii = 0;
while (ti < orderedVaultTx.length || ii < orderedVaultInfo.length) {
  if (ti < orderedVaultTx.length) interleavedVault.push(orderedVaultTx[ti++]);
  if (ii < orderedVaultInfo.length) interleavedVault.push(orderedVaultInfo[ii++]);
  // Slightly more INFO than TX -> add extra INFO every 5th cycle
  if (ii < orderedVaultInfo.length && interleavedVault.length % 11 === 0) {
    interleavedVault.push(orderedVaultInfo[ii++]);
  }
}

// Distribute 256 items uniformly over 120 days (256 / 120 = 2.1333/day -> 2 or 3/day)
const TOTAL_DAYS = 120;
let prevCum = 0;
let cursor = 0;
for (let day = 1; day <= TOTAL_DAYS; day++) {
  const nextCum = Math.round((day * interleavedVault.length) / TOTAL_DAYS);
  const count = nextCum - prevCum;
  prevCum = nextCum;
  const dateStr = addDaysIso(LAUNCH_DATE, day);
  for (let k = 0; k < count && cursor < interleavedVault.length; k++) {
    interleavedVault[cursor].releaseAt = dateStr;
    cursor++;
  }
}

const allItems = [...txItems, ...infoItems];
// Re-assign clean sequential IDs ordered: Day-1 with images -> Day-1 rest -> Vault chronologically
allItems.sort((a, b) => {
  if (a.seoStatus !== b.seoStatus) return a.seoStatus === "indexed" ? -1 : 1;
  if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
  if (a.releaseAt !== b.releaseAt) return a.releaseAt.localeCompare(b.releaseAt);
  return a.slug.localeCompare(b.slug);
});
allItems.forEach((item, idx) => {
  item.id = idx + 1;
});

// Populate relatedClusterSlugs: strictly >= 4 slugs whose releaseAt <= item.releaseAt
const day1Pillars = allItems.filter((x) => x.seoStatus === "indexed");
for (const item of allItems) {
  const sameClusterValid = allItems.filter(
    (o) => o.slug !== item.slug && o.cluster === item.cluster && o.releaseAt <= item.releaseAt
  );
  const picks = [];
  for (const o of sameClusterValid) {
    if (picks.length >= 3) break;
    picks.push(o.slug);
  }
  // Add 1 cross-cluster pillar from Day-1 (e.g., transactional pillar for informational articles!)
  const crossPool =
    item.type === "informational"
      ? day1Pillars.filter((o) => o.type === "transactional" && !picks.includes(o.slug))
      : day1Pillars.filter((o) => o.type === "informational" && !picks.includes(o.slug));
  if (crossPool.length > 0) {
    picks.push(crossPool[item.id % crossPool.length].slug);
  }
  while (picks.length < 4) {
    const fallback = day1Pillars[(item.id + picks.length) % day1Pillars.length];
    if (fallback.slug !== item.slug && !picks.includes(fallback.slug)) {
      picks.push(fallback.slug);
    }
  }
  item.relatedClusterSlugs = picks;
}

fs.mkdirSync(path.join(ROOT, "data"), { recursive: true });
const outPath = path.join(ROOT, "data", "seo-plan.json");
const lines = [
  "[",
  ...allItems.map((obj, i) => `  ${JSON.stringify(obj)}${i < allItems.length - 1 ? "," : ""}`),
  "]",
];
fs.writeFileSync(outPath, lines.join("\n") + "\n", "utf8");

// Ensure empty used-image-prompts.json exists
const usedPromptsPath = path.join(ROOT, "data", "used-image-prompts.json");
if (!fs.existsSync(usedPromptsPath)) {
  fs.writeFileSync(usedPromptsPath, "[]\n", "utf8");
}

console.log(`Generated data/seo-plan.json with ${allItems.length} items (${txItems.length} TX + ${infoItems.length} INFO).`);

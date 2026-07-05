const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Load env variables
dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/aurawatches';

// ─── Schemas ─────────────────────────────────────────────────────────────────
const ProductSchema = new mongoose.Schema({
  title:          { type: String, required: true },
  brand:          { type: String, required: true },
  description:    { type: String, required: true },
  price:          { type: Number, required: true },
  discount_price: { type: Number },
  stock_count:    { type: Number, default: 10 },
  category:       { type: String, required: true },
  image_urls:     [{ type: String }],
  specifications: {
    movement:         { type: String },
    case_material:    { type: String },
    strap_material:   { type: String },
    water_resistance: { type: String },
    case_diameter:    { type: String },
    crystal:          { type: String },
  }
});

const BannerSchema = new mongoose.Schema({
  title:       { type: String, required: true },
  image_url:   { type: String, required: true },
  link_target: { type: String, default: '/' },
  is_active:   { type: Boolean, default: true }
});

const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);
const Banner  = mongoose.models.Banner  || mongoose.model('Banner',  BannerSchema);

// ─── Verified Unsplash Watch Image Pool ──────────────────────────────────────
// 25 pre-verified Unsplash direct CDN URLs - each returns a real watch image
const IMG = [
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',  //  0 silver chrono
  'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800&q=80',  //  1 sport diver dark
  'https://images.unsplash.com/photo-1619134778706-7015533a6150?w=800&q=80',  //  2 gold luxury
  'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&q=80',     //  3 minimal white
  'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800&q=80',  //  4 rose gold
  'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=800&q=80',  //  5 black dial sport
  'https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=800&q=80',  //  6 leather strap brown
  'https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=800&q=80',     //  7 skeleton watch
  'https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=800&q=80',  //  8 vintage gold
  'https://images.unsplash.com/photo-1584245023937-af97f6b90cd4?w=800&q=80',  //  9 titanium grey
  'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&q=80',     // 10 elegant black
  'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&q=80',  // 11 dive watch blue
  'https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=800&q=80',  // 12 wrist shot silver
  'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=800&q=80',  // 13 smartwatch minimal
  'https://images.unsplash.com/photo-1604026721869-e0d73f2bbc26?w=800&q=80',  // 14 multi-hand chrono
  'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=800&q=80',  // 15 blue steel strap
  'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=800&q=80',  // 16 green dial
  'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=800&q=80',  // 17 chronograph face
  'https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?w=800&q=80',  // 18 dark leather
  'https://images.unsplash.com/photo-1606220838315-056192d5e927?w=800&q=80',  // 19 white dial classic
  'https://images.unsplash.com/photo-1622434641406-a158123450f9?w=800&q=80',  // 20 aviation pilot
  'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80',  // 21 minimal steel
  'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80',  // 22 rose gold ladies
  'https://images.unsplash.com/photo-1542496658-e33a6d0d58f7?w=800&q=80',     // 23 smart dial mesh
  'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&q=80',  // 24 chronograph silver
];

// ─── 50-Product Watch Catalog ─────────────────────────────────────────────────
// 8 Brands × avg 6 models each = 50 watches
// Pricing in Indian Rupees (₹), categories: Classic | Sport | Dive | Luxury | Smart
const watches = [

  // ── SEIKO (7 models) ────────────────────────────────────────────────────────
  {
    title: 'Seiko Presage Cocktail Time', brand: 'Seiko', category: 'Classic',
    price: 38500, discount_price: 31999, stock_count: 12,
    description: 'Inspired by Japanese cocktail culture, this Presage features a sunburst enamel dial with Roman numeral indices and an automatic movement visible through the display caseback.',
    image_urls: [IMG[3]],
    specifications: { movement: 'Automatic 4R35', case_material: 'Stainless Steel', strap_material: 'Leather', water_resistance: '50m', case_diameter: '40.5mm', crystal: 'Hardlex' }
  },
  {
    title: 'Seiko 5 Sports SRPD', brand: 'Seiko', category: 'Sport',
    price: 22000, discount_price: 17999, stock_count: 20,
    description: 'The iconic Seiko 5 Sports combines everyday ruggedness with automatic Japanese movement. Day/date display, 100m water resistance, and a bold brushed steel case.',
    image_urls: [IMG[1]],
    specifications: { movement: 'Automatic 4R36', case_material: 'Stainless Steel', strap_material: 'Steel Bracelet', water_resistance: '100m', case_diameter: '42.5mm', crystal: 'Hardlex' }
  },
  {
    title: 'Seiko Prospex Marinemaster', brand: 'Seiko', category: 'Dive',
    price: 95000, discount_price: 79999, stock_count: 6,
    description: 'Professional-grade dive watch with 200m water resistance, unidirectional rotating bezel, luminescent hands, and Hi-Beat 36000 automatic movement.',
    image_urls: [IMG[11]],
    specifications: { movement: 'Automatic 8L55', case_material: 'Titanium', strap_material: 'Silicon', water_resistance: '200m', case_diameter: '45mm', crystal: 'Sapphire' }
  },
  {
    title: 'Seiko Astron GPS Solar', brand: 'Seiko', category: 'Smart',
    price: 125000, discount_price: 109999, stock_count: 4,
    description: 'GPS-synchronized solar watch that auto-adjusts to any time zone worldwide. Features a dual-time function and perpetual calendar powered entirely by solar energy.',
    image_urls: [IMG[13]],
    specifications: { movement: 'GPS Solar 3X22', case_material: 'Titanium', strap_material: 'Titanium Bracelet', water_resistance: '100m', case_diameter: '47mm', crystal: 'Sapphire' }
  },
  {
    title: 'Seiko Coutura Solar Perpetual', brand: 'Seiko', category: 'Classic',
    price: 32000, discount_price: 26999, stock_count: 15,
    description: 'Elegant solar-powered timepiece with a champagne dial, rose-gold indices, and perpetual calendar. The power reserve indicator ensures you never miss a moment.',
    image_urls: [IMG[4]],
    specifications: { movement: 'Solar V175', case_material: 'Stainless Steel', strap_material: 'Leather', water_resistance: '50m', case_diameter: '41mm', crystal: 'Hardlex' }
  },
  {
    title: 'Seiko Presage Sharp Edged', brand: 'Seiko', category: 'Luxury',
    price: 65000, discount_price: 54999, stock_count: 8,
    description: 'Inspired by Japanese craftsmanship, this Sharp Edged series features an Arita porcelain dial with intricate hand-painted lacquer patterns and faceted case.',
    image_urls: [IMG[7]],
    specifications: { movement: 'Automatic 6R31', case_material: 'Stainless Steel', strap_material: 'Calf Leather', water_resistance: '50m', case_diameter: '40mm', crystal: 'Sapphire' }
  },
  {
    title: 'Seiko SNK809 Field Watch', brand: 'Seiko', category: 'Sport',
    price: 14500, discount_price: 11999, stock_count: 25,
    description: 'A cult-favourite field watch with canvas NATO strap, luminous hands, and reliable 7S26 automatic movement. Lightweight and durable for outdoor adventures.',
    image_urls: [IMG[6]],
    specifications: { movement: 'Automatic 7S26', case_material: 'Stainless Steel', strap_material: 'Canvas NATO', water_resistance: '30m', case_diameter: '37mm', crystal: 'Hardlex' }
  },

  // ── CITIZEN (7 models) ───────────────────────────────────────────────────────
  {
    title: 'Citizen Eco-Drive Promaster Diver', brand: 'Citizen', category: 'Dive',
    price: 32000, discount_price: 27499, stock_count: 10,
    description: 'Solar-powered dive watch with 200m water resistance, unidirectional rotating bezel, and anti-reflective mineral crystal. Never needs a battery.',
    image_urls: [IMG[15]],
    specifications: { movement: 'Eco-Drive E168', case_material: 'Stainless Steel', strap_material: 'Polyurethane', water_resistance: '200m', case_diameter: '44mm', crystal: 'Mineral' }
  },
  {
    title: 'Citizen Chandler Eco-Drive', brand: 'Citizen', category: 'Classic',
    price: 19500, discount_price: 16499, stock_count: 18,
    description: 'Sleek Eco-Drive classic with a silver-tone dial, date display, and light-powered movement that charges from any light source — never needs a battery change.',
    image_urls: [IMG[19]],
    specifications: { movement: 'Eco-Drive B612', case_material: 'Stainless Steel', strap_material: 'Steel Bracelet', water_resistance: '100m', case_diameter: '40mm', crystal: 'Mineral' }
  },
  {
    title: 'Citizen Atomic Titanium AT4010', brand: 'Citizen', category: 'Smart',
    price: 62000, discount_price: 52999, stock_count: 5,
    description: 'Super-titanium case with atomic timekeeping across 43 cities. Perpetual calendar, dual-time, and 24-hour hand for travellers who demand perfection.',
    image_urls: [IMG[9]],
    specifications: { movement: 'Atomic Eco-Drive H820', case_material: 'Super Titanium', strap_material: 'Titanium Bracelet', water_resistance: '100m', case_diameter: '43mm', crystal: 'Sapphire' }
  },
  {
    title: 'Citizen NB1040 Open-Heart', brand: 'Citizen', category: 'Classic',
    price: 28000, discount_price: 22999, stock_count: 14,
    description: 'Open-heart automatic with a skeleton sub-dial that lets you watch the mechanical heart of the watch. Exhibition caseback reveals the 23-jewel movement.',
    image_urls: [IMG[7]],
    specifications: { movement: 'Automatic 8210', case_material: 'Stainless Steel', strap_material: 'Leather', water_resistance: '50m', case_diameter: '40mm', crystal: 'Sapphire' }
  },
  {
    title: 'Citizen Promaster Sky Chrono', brand: 'Citizen', category: 'Sport',
    price: 48000, discount_price: 40999, stock_count: 7,
    description: 'Inspired by aviation, this Eco-Drive chronograph features a slide-rule bezel for airspeed calculations, dual-time zone, and 200m water resistance.',
    image_urls: [IMG[20]],
    specifications: { movement: 'Eco-Drive E670', case_material: 'Stainless Steel', strap_material: 'Rubber', water_resistance: '200m', case_diameter: '46mm', crystal: 'Sapphire' }
  },
  {
    title: 'Citizen Silhouette Crystal Ladies', brand: 'Citizen', category: 'Classic',
    price: 22000, discount_price: 18499, stock_count: 16,
    description: 'Gracefully thin silhouette adorned with Swarovski crystal accents on the bezel and bracelet. Eco-Drive powered for a lifetime of effortless elegance.',
    image_urls: [IMG[22]],
    specifications: { movement: 'Eco-Drive E031', case_material: 'Stainless Steel', strap_material: 'Steel Bracelet', water_resistance: '30m', case_diameter: '34mm', crystal: 'Mineral' }
  },
  {
    title: 'Citizen BN0193 Marine ISO Diver', brand: 'Citizen', category: 'Dive',
    price: 41000, discount_price: 34999, stock_count: 9,
    description: 'ISO 6425 certified professional diver with unidirectional ratchet bezel and Eco-Drive solar movement. Crafted for deep-sea explorers who demand reliability.',
    image_urls: [IMG[5]],
    specifications: { movement: 'Eco-Drive J810', case_material: 'Titanium', strap_material: 'Rubber', water_resistance: '300m', case_diameter: '45mm', crystal: 'Sapphire' }
  },

  // ── TITAN (6 models) ──────────────────────────────────────────────────────────
  {
    title: 'Titan Edge Ultra Slim', brand: 'Titan', category: 'Classic',
    price: 12000, discount_price: 9999, stock_count: 30,
    description: 'One of the world\'s slimmest watches at just 3.5mm. Features a white dial with gold Roman numerals, leather strap, and Swiss quartz precision.',
    image_urls: [IMG[21]],
    specifications: { movement: 'Swiss Quartz', case_material: 'Stainless Steel', strap_material: 'Leather', water_resistance: '30m', case_diameter: '38mm', crystal: 'Sapphire' }
  },
  {
    title: 'Titan Regalia Grand', brand: 'Titan', category: 'Luxury',
    price: 35000, discount_price: 28999, stock_count: 8,
    description: 'Grand authoritative dial with a guilloché pattern, sunburst gold finish, and ornate crown. The Regalia Grand commands respect in every boardroom.',
    image_urls: [IMG[2]],
    specifications: { movement: 'Swiss Quartz', case_material: 'Gold-Plated Brass', strap_material: 'Alligator Leather', water_resistance: '30m', case_diameter: '43mm', crystal: 'Sapphire' }
  },
  {
    title: 'Titan Purple Ladies Collection', brand: 'Titan', category: 'Classic',
    price: 8500, discount_price: 6999, stock_count: 20,
    description: 'Designed for the modern Indian woman with a violet mother-of-pearl dial, diamond-cut bezel, and a slim stainless steel bracelet.',
    image_urls: [IMG[22]],
    specifications: { movement: 'Quartz', case_material: 'Stainless Steel', strap_material: 'Steel Bracelet', water_resistance: '30m', case_diameter: '32mm', crystal: 'Mineral' }
  },
  {
    title: 'Titan Octane Speed Chrono', brand: 'Titan', category: 'Sport',
    price: 16000, discount_price: 13499, stock_count: 15,
    description: 'Built for speed with a bold matte-black PVD case, multi-hand chronograph, 100m water resistance, and tachymeter scale for motorsport enthusiasts.',
    image_urls: [IMG[10]],
    specifications: { movement: 'Quartz Chronograph', case_material: 'PVD Steel', strap_material: 'Silicone', water_resistance: '100m', case_diameter: '45mm', crystal: 'Mineral' }
  },
  {
    title: 'Titan Raga Viva Rose Gold', brand: 'Titan', category: 'Classic',
    price: 9800, discount_price: 7999, stock_count: 22,
    description: 'Delicate and feminine, the Raga Viva features a rose-gold case, blush-pink dial, and satin-mesh bracelet — perfect for festive occasions.',
    image_urls: [IMG[4]],
    specifications: { movement: 'Quartz', case_material: 'Stainless Steel', strap_material: 'Mesh Bracelet', water_resistance: '30m', case_diameter: '30mm', crystal: 'Mineral' }
  },
  {
    title: 'Titan Neo Automatic', brand: 'Titan', category: 'Classic',
    price: 18500, discount_price: 15299, stock_count: 11,
    description: 'India\'s favourite automatic with a visible rotor, day-date display, and signature sunburst dial. Affordable mechanical watchmaking, proudly Indian.',
    image_urls: [IMG[0]],
    specifications: { movement: 'Automatic', case_material: 'Stainless Steel', strap_material: 'Leather', water_resistance: '50m', case_diameter: '42mm', crystal: 'Mineral' }
  },

  // ── TISSOT (6 models) ────────────────────────────────────────────────────────
  {
    title: 'Tissot PRX Powermatic 80', brand: 'Tissot', category: 'Classic',
    price: 49500, discount_price: 42999, stock_count: 10,
    description: '1970s-inspired integrated bracelet watch with 80-hour power reserve and silicium hairspring. Slim, geometric, and utterly Swiss in character.',
    image_urls: [IMG[12]],
    specifications: { movement: 'Powermatic 80', case_material: 'Stainless Steel', strap_material: 'Integrated Steel Bracelet', water_resistance: '100m', case_diameter: '40mm', crystal: 'Sapphire' }
  },
  {
    title: 'Tissot T-Race MotoGP Chrono', brand: 'Tissot', category: 'Sport',
    price: 52000, discount_price: 44999, stock_count: 8,
    description: 'The official MotoGP timing partner: silicon balance spring, 45mm racing-inspired case, tachymeter, and luminescent markers on a carbon-fibre effect dial.',
    image_urls: [IMG[17]],
    specifications: { movement: 'Quartz ETA G10.212', case_material: 'Stainless Steel', strap_material: 'Silicon', water_resistance: '100m', case_diameter: '45mm', crystal: 'Sapphire' }
  },
  {
    title: 'Tissot Seastar 1000 Diver', brand: 'Tissot', category: 'Dive',
    price: 58000, discount_price: 49999, stock_count: 6,
    description: 'Swiss Made diver with 300m water resistance, unidirectional bezel, and screw-down crown. Available in bold colour-matched dial and bezel combinations.',
    image_urls: [IMG[16]],
    specifications: { movement: 'Automatic ETA 2824-2', case_material: 'Stainless Steel', strap_material: 'Rubber', water_resistance: '300m', case_diameter: '43mm', crystal: 'Sapphire' }
  },
  {
    title: 'Tissot Gentleman Powermatic', brand: 'Tissot', category: 'Classic',
    price: 62000, discount_price: 53999, stock_count: 9,
    description: 'Swiss Made dress watch combining a slim profile, sunburst blue dial, and 80-hour power reserve automatic. Dress it up, dress it down.',
    image_urls: [IMG[3]],
    specifications: { movement: 'Powermatic 80', case_material: 'Stainless Steel', strap_material: 'Leather', water_resistance: '100m', case_diameter: '40mm', crystal: 'Sapphire' }
  },
  {
    title: 'Tissot Le Locle Automatic', brand: 'Tissot', category: 'Luxury',
    price: 78000, discount_price: 66999, stock_count: 5,
    description: 'Named after the birthplace of Swiss watchmaking, the Le Locle features a beautiful guilloché dial, Roman numerals, and 80-hour Powermatic reserve.',
    image_urls: [IMG[8]],
    specifications: { movement: 'Powermatic 80 T006', case_material: 'Stainless Steel', strap_material: 'Leather', water_resistance: '30m', case_diameter: '39.3mm', crystal: 'Sapphire' }
  },
  {
    title: 'Tissot T-Touch Solar Expert', brand: 'Tissot', category: 'Smart',
    price: 115000, discount_price: 98999, stock_count: 4,
    description: 'Tactile sapphire crystal with 20+ functions including altimeter, thermometer, compass, and chronograph. Solar powered titanium with endless battery life.',
    image_urls: [IMG[24]],
    specifications: { movement: 'Solar Quartz E83', case_material: 'Titanium', strap_material: 'Rubber', water_resistance: '100m', case_diameter: '45mm', crystal: 'Tactile Sapphire' }
  },

  // ── RADO (6 models) ───────────────────────────────────────────────────────────
  {
    title: 'Rado True Thinline Ceramic', brand: 'Rado', category: 'Luxury',
    price: 95000, discount_price: 82999, stock_count: 5,
    description: 'Ultra-thin high-tech ceramic at 5mm, Japanese-finish monochrome dial, and Swiss quartz movement. Rado\'s most minimal and elegant creation.',
    image_urls: [IMG[21]],
    specifications: { movement: 'Swiss Quartz ETA 210.001', case_material: 'High-Tech Ceramic', strap_material: 'Ceramic Bracelet', water_resistance: '30m', case_diameter: '40mm', crystal: 'Sapphire' }
  },
  {
    title: 'Rado Captain Cook HTC Diver', brand: 'Rado', category: 'Dive',
    price: 125000, discount_price: 107999, stock_count: 4,
    description: 'Heritage dive watch reimagined in scratch-resistant bronze-tone ceramic with 80-hour power reserve automatic movement and 300m water resistance.',
    image_urls: [IMG[5]],
    specifications: { movement: 'Automatic Calibre 80', case_material: 'High-Tech Ceramic', strap_material: 'Rubber', water_resistance: '300m', case_diameter: '43mm', crystal: 'Sapphire' }
  },
  {
    title: 'Rado Centrix Sunray Automatic', brand: 'Rado', category: 'Classic',
    price: 85000, discount_price: 71999, stock_count: 7,
    description: 'Refined centre-seconds automatic with a polished steel case, blue sunburst dial, and three-link bracelet. Timeless Swiss horology for the discerning collector.',
    image_urls: [IMG[15]],
    specifications: { movement: 'Automatic Calibre 763', case_material: 'Stainless Steel', strap_material: 'Steel Bracelet', water_resistance: '50m', case_diameter: '39.5mm', crystal: 'Sapphire' }
  },
  {
    title: 'Rado HyperChrome Chronograph', brand: 'Rado', category: 'Sport',
    price: 145000, discount_price: 124999, stock_count: 3,
    description: 'Futuristic chronograph in high-tech ceramic with skeletonised sub-dial. Swiss automatic movement with column-wheel mechanism for precision timing.',
    image_urls: [IMG[14]],
    specifications: { movement: 'Automatic Calibre 801', case_material: 'High-Tech Ceramic', strap_material: 'Ceramic Bracelet', water_resistance: '100m', case_diameter: '45mm', crystal: 'Sapphire' }
  },
  {
    title: 'Rado DiaStar Original', brand: 'Rado', category: 'Luxury',
    price: 110000, discount_price: 94999, stock_count: 4,
    description: 'The watch that started it all in 1962. Hardmetal case, anti-scratch sapphire crystal, and the legendary integrated bracelet design that defined Rado\'s DNA.',
    image_urls: [IMG[2]],
    specifications: { movement: 'Automatic HNE-251', case_material: 'Carbide Hardmetal', strap_material: 'Hardmetal Bracelet', water_resistance: '30m', case_diameter: '38mm', crystal: 'Sapphire' }
  },
  {
    title: 'Rado True Round Ladies Diamond', brand: 'Rado', category: 'Classic',
    price: 75000, discount_price: 63999, stock_count: 6,
    description: 'Polished white ceramic case and bracelet with diamond hour markers and mother-of-pearl dial. Swiss quartz movement in a watch of exceptional feminine beauty.',
    image_urls: [IMG[22]],
    specifications: { movement: 'Swiss Quartz', case_material: 'High-Tech Ceramic', strap_material: 'Ceramic Bracelet', water_resistance: '30m', case_diameter: '33mm', crystal: 'Sapphire' }
  },

  // ── CASIO / G-SHOCK (6 models) ───────────────────────────────────────────────
  {
    title: 'Casio G-Shock GA-2100 CasiOak', brand: 'Casio', category: 'Sport',
    price: 10995, discount_price: 8999, stock_count: 30,
    description: 'The "CasiOak" — octagonal bezel that became an internet sensation. Carbon core guard construction, 200m water resistance, and 8-function digital display.',
    image_urls: [IMG[10]],
    specifications: { movement: 'Quartz', case_material: 'Carbon Core Guard', strap_material: 'Resin', water_resistance: '200m', case_diameter: '45.4mm', crystal: 'Mineral' }
  },
  {
    title: 'Casio G-Shock Mudmaster GWG-2000', brand: 'Casio', category: 'Sport',
    price: 55000, discount_price: 46999, stock_count: 7,
    description: 'Triple sensor (altimeter, barometer, compass), Tough Solar, Multi-Band 6 atomic timekeeping. Mud-resistant structure survives the harshest environments.',
    image_urls: [IMG[6]],
    specifications: { movement: 'Tough Solar / Atomic', case_material: 'Carbon Reinforced Resin', strap_material: 'Resin + Fabric', water_resistance: '200m', case_diameter: '54.5mm', crystal: 'Sapphire' }
  },
  {
    title: 'Casio Edifice EFR-S572 Solar', brand: 'Casio', category: 'Classic',
    price: 14995, discount_price: 12499, stock_count: 18,
    description: 'Slim Edifice chronograph with matte-black PVD case, motorsport-inspired red accents, and solar charging. Elegant, precise, and built for performance.',
    image_urls: [IMG[14]],
    specifications: { movement: 'Solar Quartz', case_material: 'Stainless Steel', strap_material: 'Steel Bracelet', water_resistance: '100m', case_diameter: '42mm', crystal: 'Mineral' }
  },
  {
    title: 'Casio Pro Trek PRW-6600', brand: 'Casio', category: 'Smart',
    price: 28000, discount_price: 23999, stock_count: 10,
    description: 'GPS + Triple Sensor (altimeter, barometer, compass), Multi-Band 6 timekeeping, and Tough Solar power for mountaineers and adventurers.',
    image_urls: [IMG[9]],
    specifications: { movement: 'GPS Solar', case_material: 'Stainless Steel', strap_material: 'Resin', water_resistance: '100m', case_diameter: '52mm', crystal: 'Mineral' }
  },
  {
    title: 'Casio G-Steel GST-B500D', brand: 'Casio', category: 'Sport',
    price: 19995, discount_price: 16999, stock_count: 15,
    description: 'G-Steel slim series with carbon monocoque case, Bluetooth phone finder, and analog-digital display. Premium metal dial and sapphire crystal in a G-Shock.',
    image_urls: [IMG[23]],
    specifications: { movement: 'Quartz + Bluetooth', case_material: 'Carbon Monocoque', strap_material: 'Resin', water_resistance: '200m', case_diameter: '50mm', crystal: 'Sapphire' }
  },
  {
    title: 'Casio Vintage Gold Calculator', brand: 'Casio', category: 'Classic',
    price: 4995, discount_price: 3999, stock_count: 40,
    description: 'The retro icon reborn. Fully functional calculator watch in gold-tone stainless steel — a pop-culture statement on your wrist since 1985.',
    image_urls: [IMG[8]],
    specifications: { movement: 'Quartz', case_material: 'Gold-Tone Stainless Steel', strap_material: 'Resin', water_resistance: '30m', case_diameter: '38.3mm', crystal: 'Mineral' }
  },

  // ── GUESS (6 models) ──────────────────────────────────────────────────────────
  {
    title: 'Guess Frontier Multi-Function', brand: 'Guess', category: 'Sport',
    price: 18500, discount_price: 14999, stock_count: 20,
    description: 'Bold sporty design with a gunmetal-tone case, chronograph sub-dials, and a striking blue dial. Day/date display and 50m water resistance.',
    image_urls: [IMG[17]],
    specifications: { movement: 'Quartz Chronograph', case_material: 'Alloy', strap_material: 'Rubber', water_resistance: '50m', case_diameter: '46mm', crystal: 'Mineral' }
  },
  {
    title: 'Guess Chelsea Rose Gold Ladies', brand: 'Guess', category: 'Classic',
    price: 12000, discount_price: 9499, stock_count: 25,
    description: 'A feminine and fashionable rose-gold watch with crystal-studded bezel, blush-pink dial, and thin bracelet — perfect for the modern style-conscious woman.',
    image_urls: [IMG[4]],
    specifications: { movement: 'Quartz', case_material: 'Rose-Gold Alloy', strap_material: 'Metal Bracelet', water_resistance: '30m', case_diameter: '36mm', crystal: 'Mineral' }
  },
  {
    title: 'Guess Atlas Skeleton Auto', brand: 'Guess', category: 'Classic',
    price: 24000, discount_price: 19999, stock_count: 12,
    description: 'Skeleton dial reveals a fully automatic movement with ornate bridges and rotor. Stainless steel case with gunmetal finish and genuine leather strap.',
    image_urls: [IMG[7]],
    specifications: { movement: 'Automatic', case_material: 'Stainless Steel', strap_material: 'Leather', water_resistance: '30m', case_diameter: '44mm', crystal: 'Mineral' }
  },
  {
    title: 'Guess Rigor All-Black PVD', brand: 'Guess', category: 'Sport',
    price: 16500, discount_price: 13499, stock_count: 18,
    description: 'All-black PVD treatment on case and bracelet, with date window and luminescent hands. A strong, masculine design statement for bold personalities.',
    image_urls: [IMG[10]],
    specifications: { movement: 'Quartz', case_material: 'PVD Steel', strap_material: 'Steel Bracelet', water_resistance: '50m', case_diameter: '44mm', crystal: 'Mineral' }
  },
  {
    title: 'Guess Exposure Gold Mesh', brand: 'Guess', category: 'Classic',
    price: 11000, discount_price: 8799, stock_count: 22,
    description: 'Trendy gold-tone mesh bracelet watch with a champagne dial and minimalist Roman numerals. Lightweight and perfect for everyday fashion.',
    image_urls: [IMG[19]],
    specifications: { movement: 'Quartz', case_material: 'Gold-Tone Alloy', strap_material: 'Mesh Bracelet', water_resistance: '30m', case_diameter: '40mm', crystal: 'Mineral' }
  },
  {
    title: 'Guess Venture Aviation Chrono', brand: 'Guess', category: 'Sport',
    price: 22000, discount_price: 18499, stock_count: 13,
    description: 'Aviation-inspired chronograph with three sub-dials, tachymeter scale, and sapphire-coated crystal. For those who live life in the fast lane.',
    image_urls: [IMG[20]],
    specifications: { movement: 'Quartz Chronograph', case_material: 'Stainless Steel', strap_material: 'Leather', water_resistance: '50m', case_diameter: '46mm', crystal: 'Mineral' }
  },

  // ── FOSSIL (6 models) ────────────────────────────────────────────────────────
  {
    title: 'Fossil Townsman Hand-Wind', brand: 'Fossil', category: 'Classic',
    price: 18000, discount_price: 14999, stock_count: 17,
    description: 'Hand-wound mechanical watch with a skeletonised dial, Roman numeral indices, and genuine leather strap. Old-world charm meets modern craftsmanship.',
    image_urls: [IMG[7]],
    specifications: { movement: 'Mechanical ME-3132', case_material: 'Stainless Steel', strap_material: 'Leather', water_resistance: '50m', case_diameter: '44mm', crystal: 'Mineral' }
  },
  {
    title: 'Fossil Grant Sunray Blue Auto', brand: 'Fossil', category: 'Classic',
    price: 22000, discount_price: 17999, stock_count: 14,
    description: 'Retro automatic with a sunray-brushed blue dial, open-heart window at 6 o\'clock, and vintage-style leather strap with contrast stitching.',
    image_urls: [IMG[15]],
    specifications: { movement: 'Automatic ME-3178', case_material: 'Stainless Steel', strap_material: 'Leather', water_resistance: '50m', case_diameter: '44mm', crystal: 'Mineral' }
  },
  {
    title: 'Fossil Neutra Bauhaus Chrono', brand: 'Fossil', category: 'Classic',
    price: 16500, discount_price: 13499, stock_count: 20,
    description: 'Clean Bauhaus-inspired chronograph with a white minimalist dial, stainless steel case, and mesh bracelet. Understated, refined, and effortlessly cool.',
    image_urls: [IMG[0]],
    specifications: { movement: 'Quartz Chronograph FS5383', case_material: 'Stainless Steel', strap_material: 'Mesh Bracelet', water_resistance: '50m', case_diameter: '44mm', crystal: 'Mineral' }
  },
  {
    title: 'Fossil Hybrid HR Smart', brand: 'Fossil', category: 'Smart',
    price: 14995, discount_price: 12499, stock_count: 22,
    description: 'Traditional analog hands with a hidden e-ink display for notifications. Heart-rate tracking, step counting, and weeks of battery life in a classic watch body.',
    image_urls: [IMG[23]],
    specifications: { movement: 'Hybrid HR', case_material: 'Stainless Steel', strap_material: 'Leather', water_resistance: '30m', case_diameter: '42mm', crystal: 'Mineral' }
  },
  {
    title: 'Fossil Bannon Sport Multi-Function', brand: 'Fossil', category: 'Sport',
    price: 12500, discount_price: 9999, stock_count: 25,
    description: 'Sport-inspired multi-function with 3 sub-dials, bold case, and silicone strap. Day, date, and 24-hour display in a package built for active lifestyles.',
    image_urls: [IMG[18]],
    specifications: { movement: 'Quartz FS5236', case_material: 'Stainless Steel', strap_material: 'Silicone', water_resistance: '100m', case_diameter: '45mm', crystal: 'Mineral' }
  },
  {
    title: 'Fossil Carlie Mini Ladies', brand: 'Fossil', category: 'Classic',
    price: 10000, discount_price: 7999, stock_count: 28,
    description: 'Dainty 28mm quartz watch with a starburst silver dial and three-link stainless steel bracelet. A minimalist everyday companion for the elegant woman.',
    image_urls: [IMG[22]],
    specifications: { movement: 'Quartz', case_material: 'Stainless Steel', strap_material: 'Steel Bracelet', water_resistance: '50m', case_diameter: '28mm', crystal: 'Mineral' }
  },
];

// ─── Seed Function ────────────────────────────────────────────────────────────
const seedData = async () => {
  try {
    console.log('Connecting to database...');
    await mongoose.connect(MONGODB_URI);
    console.log('Connected. Clearing old data...');

    await Product.deleteMany({});
    await Banner.deleteMany({});

    console.log('Inserting promotional banners...');
    await Banner.create([
      {
        title: 'The Aura Chrono Masterpiece',
        image_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1600&q=80',
        link_target: '/products',
        is_active: true
      },
      {
        title: 'The Voyager Collection',
        image_url: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=1600&q=80',
        link_target: '/products',
        is_active: true
      },
      {
        title: 'Swiss Prestige Selection',
        image_url: 'https://images.unsplash.com/photo-1619134778706-7015533a6150?w=1600&q=80',
        link_target: '/products?brand=Tissot',
        is_active: true
      }
    ]);

    console.log(`Inserting ${watches.length} premium watch models...`);
    await Product.create(watches);

    console.log(`\n✅ SUCCESS! Database seeded with ${watches.length} watch products across 8 brands.\n`);
    console.log('Brands   : Seiko (7) | Citizen (7) | Titan (6) | Tissot (6) | Rado (6) | Casio (6) | Guess (6) | Fossil (6)');
    console.log('Categories: Classic | Sport | Dive | Luxury | Smart');
    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    mongoose.connection.close();
    process.exit(1);
  }
};

seedData();



import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import bcrypt from 'bcryptjs';

let dbInstance: any = null;
let isSeeding = false;

export default async function connectDB() {
  if (dbInstance) return dbInstance;

  try {
    dbInstance = await open({
      filename: './aurawatches.db',
      driver: sqlite3.Database
    });

    await dbInstance.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT 'customer',
        createdAt TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS products (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        brand TEXT NOT NULL,
        description TEXT NOT NULL,
        price REAL NOT NULL,
        discount_price REAL,
        stock_count INTEGER NOT NULL DEFAULT 0,
        category TEXT NOT NULL,
        image_urls TEXT NOT NULL,
        specifications TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS banners (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        image_url TEXT NOT NULL,
        link_target TEXT NOT NULL DEFAULT '/',
        is_active INTEGER NOT NULL DEFAULT 1
      );

      CREATE TABLE IF NOT EXISTS orders (
        id TEXT PRIMARY KEY,
        userId TEXT NOT NULL,
        userEmail TEXT NOT NULL,
        userName TEXT NOT NULL,
        items TEXT NOT NULL,
        totalAmount REAL NOT NULL,
        status TEXT NOT NULL DEFAULT 'Processing',
        createdAt TEXT NOT NULL
      );
    `);

    console.log('SQLite Database Connected & Configured.');

    if (isSeeding) return dbInstance;

    // ── Seed Admin & Customer Users ─────────────────────────────────────────
    const adminUser = await dbInstance.get('SELECT * FROM users WHERE email = ?', ['admin@aurawatches.com']);
    if (!adminUser) {
      isSeeding = true;
      try {
        const hashedPassword = bcrypt.hashSync('password123', 10);
        await dbInstance.run(
          `INSERT OR IGNORE INTO users (id, name, email, password, role, createdAt) VALUES (?, ?, ?, ?, ?, ?)`,
          ['admin-id-12345', 'Aura Admin', 'admin@aurawatches.com', hashedPassword, 'admin', new Date().toISOString()]
        );
        await dbInstance.run(
          `INSERT OR IGNORE INTO users (id, name, email, password, role, createdAt) VALUES (?, ?, ?, ?, ?, ?)`,
          ['customer-id-999', 'Aarav Sharma', 'aarav@gmail.com', hashedPassword, 'customer', new Date().toISOString()]
        );
      } finally { isSeeding = false; }
    }

    // ── Seed Promotional Banners ─────────────────────────────────────────────
    const bannerCount = await dbInstance.get('SELECT count(*) as count FROM banners');
    if (bannerCount.count === 0) {
      isSeeding = true;
      try {
        await dbInstance.run(
          `INSERT OR IGNORE INTO banners (id, title, image_url, link_target, is_active) VALUES (?, ?, ?, ?, ?)`,
          ['banner-1', 'The Aura Chrono Masterpiece', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1600', '/products', 1]
        );
        await dbInstance.run(
          `INSERT OR IGNORE INTO banners (id, title, image_url, link_target, is_active) VALUES (?, ?, ?, ?, ?)`,
          ['banner-2', 'The Voyager Collection', 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=1600', '/products', 1]
        );
        await dbInstance.run(
          `INSERT OR IGNORE INTO banners (id, title, image_url, link_target, is_active) VALUES (?, ?, ?, ?, ?)`,
          ['banner-3', 'Swiss Prestige Selection', 'https://images.unsplash.com/photo-1619134778706-7015533a6150?w=1600', '/products?brand=Tissot', 1]
        );
      } finally { isSeeding = false; }
    }

    // ── Seed 50 Watch Products ────────────────────────────────────────────────
    const productCount = await dbInstance.get('SELECT count(*) as count FROM products');
    if (productCount.count !== 50 && !isSeeding) {
      isSeeding = true;
      try {
        console.log('Clearing old products and seeding 50 premium watches...');
        await dbInstance.run('DELETE FROM products');

        // 25 direct Unsplash CDN URLs – ?w=800 only, no auto/fit params that cause 401
        const IMG = [
          'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800', //  0 Minimal steel
          'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800', //  1 Sport dark (Verified Chronograph)
          'https://images.unsplash.com/photo-1619134778706-7015533a6150?w=800', //  2 Gold luxury
          'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800', //  3 Classic on wrist
          'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800', //  4 Smartwatch
          'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=800', //  5 Black sport
          'https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=800', //  6 Leather brown
          'https://images.unsplash.com/photo-1623998021450-85c24c626a5a?w=800', //  7 Skeleton face
          'https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=800', //  8 Vintage gold
          'https://images.unsplash.com/photo-1584245023937-af97f6b90cd4?w=800', //  9 Titanium grey
          'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800',    // 10 Elegant black
          'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800', // 11 Dive blue
          'https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=800', // 12 Wrist silver
          'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=800', // 13 Smartwatch black
          'https://images.unsplash.com/photo-1604026721869-e0d73f2bbc26?w=800', // 14 Multihand luxury
          'https://images.unsplash.com/photo-1517462964-21fdcec3f25b?w=800',    // 15 Watch face details (Verified watch)
          'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=800', // 16 Green Submariner
          'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=800', // 17 Chrono face
          'https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?w=800', // 18 Dark leather classic
          'https://images.unsplash.com/photo-1639006570490-79c0c53f1080?w=800', // 19 Luxury watch face (Verified watch)
          'https://images.unsplash.com/photo-1622434641406-a158123450f9?w=800', // 20 Aviation style
          'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=800',    // 21 Wood table watch
          'https://images.unsplash.com/photo-1629581678313-36cf745a9af9?w=800', // 22 Watch lying flat (Verified watch)
          'https://images.unsplash.com/photo-1609587312208-cad544fa69d8?w=800', // 23 Rose gold ladies (Verified watch)
          'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800', // 24 Chrono silver steel
        ];

        type WatchEntry = {
          id: string; title: string; brand: string; category: string;
          price: number; discount_price: number | null; stock: number;
          img: number; movement: string; case_m: string; strap: string;
        };

        const watches: WatchEntry[] = [
          // ── SEIKO (7) ──────────────────────────────────────────────────────
          {id:'watch-seiko-1',title:'Seiko Presage Cocktail Time',brand:'Seiko',category:'Classic',price:38500,discount_price:31999,stock:12,img:3,movement:'Automatic 4R35',case_m:'Stainless Steel',strap:'Leather'},
          {id:'watch-seiko-2',title:'Seiko 5 Sports SRPD',brand:'Seiko',category:'Sport',price:22000,discount_price:17999,stock:20,img:1,movement:'Automatic 4R36',case_m:'Stainless Steel',strap:'Steel Bracelet'},
          {id:'watch-seiko-3',title:'Seiko Prospex Marinemaster',brand:'Seiko',category:'Dive',price:95000,discount_price:79999,stock:6,img:11,movement:'Automatic 8L55',case_m:'Titanium',strap:'Silicon'},
          {id:'watch-seiko-4',title:'Seiko Astron GPS Solar',brand:'Seiko',category:'Smart',price:125000,discount_price:109999,stock:4,img:13,movement:'GPS Solar 3X22',case_m:'Titanium',strap:'Titanium Bracelet'},
          {id:'watch-seiko-5',title:'Seiko Coutura Solar Perpetual',brand:'Seiko',category:'Classic',price:32000,discount_price:26999,stock:15,img:4,movement:'Solar V175',case_m:'Stainless Steel',strap:'Leather'},
          {id:'watch-seiko-6',title:'Seiko Presage Sharp Edged',brand:'Seiko',category:'Luxury',price:65000,discount_price:54999,stock:8,img:7,movement:'Automatic 6R31',case_m:'Stainless Steel',strap:'Calf Leather'},
          {id:'watch-seiko-7',title:'Seiko SNK809 Field Watch',brand:'Seiko',category:'Sport',price:14500,discount_price:11999,stock:25,img:6,movement:'Automatic 7S26',case_m:'Stainless Steel',strap:'Canvas NATO'},
          // ── CITIZEN (7) ────────────────────────────────────────────────────
          {id:'watch-citizen-1',title:'Citizen Eco-Drive Promaster Diver',brand:'Citizen',category:'Dive',price:32000,discount_price:27499,stock:10,img:15,movement:'Eco-Drive E168',case_m:'Stainless Steel',strap:'Polyurethane'},
          {id:'watch-citizen-2',title:'Citizen Chandler Eco-Drive',brand:'Citizen',category:'Classic',price:19500,discount_price:16499,stock:18,img:19,movement:'Eco-Drive B612',case_m:'Stainless Steel',strap:'Steel Bracelet'},
          {id:'watch-citizen-3',title:'Citizen Atomic Titanium AT4010',brand:'Citizen',category:'Smart',price:62000,discount_price:52999,stock:5,img:9,movement:'Atomic Eco-Drive H820',case_m:'Super Titanium',strap:'Titanium Bracelet'},
          {id:'watch-citizen-4',title:'Citizen NB1040 Open-Heart',brand:'Citizen',category:'Classic',price:28000,discount_price:22999,stock:14,img:7,movement:'Automatic 8210',case_m:'Stainless Steel',strap:'Leather'},
          {id:'watch-citizen-5',title:'Citizen Promaster Sky Chrono',brand:'Citizen',category:'Sport',price:48000,discount_price:40999,stock:7,img:20,movement:'Eco-Drive E670',case_m:'Stainless Steel',strap:'Rubber'},
          {id:'watch-citizen-6',title:'Citizen Silhouette Crystal Ladies',brand:'Citizen',category:'Classic',price:22000,discount_price:18499,stock:16,img:22,movement:'Eco-Drive E031',case_m:'Stainless Steel',strap:'Steel Bracelet'},
          {id:'watch-citizen-7',title:'Citizen BN0193 Marine ISO Diver',brand:'Citizen',category:'Dive',price:41000,discount_price:34999,stock:9,img:5,movement:'Eco-Drive J810',case_m:'Titanium',strap:'Rubber'},
          // ── TITAN (6) ──────────────────────────────────────────────────────
          {id:'watch-titan-1',title:'Titan Edge Ultra Slim',brand:'Titan',category:'Classic',price:12000,discount_price:9999,stock:30,img:21,movement:'Swiss Quartz',case_m:'Stainless Steel',strap:'Leather'},
          {id:'watch-titan-2',title:'Titan Regalia Grand',brand:'Titan',category:'Luxury',price:35000,discount_price:28999,stock:8,img:2,movement:'Swiss Quartz',case_m:'Gold-Plated Brass',strap:'Alligator Leather'},
          {id:'watch-titan-3',title:'Titan Purple Ladies Collection',brand:'Titan',category:'Classic',price:8500,discount_price:6999,stock:20,img:22,movement:'Quartz',case_m:'Stainless Steel',strap:'Steel Bracelet'},
          {id:'watch-titan-4',title:'Titan Octane Speed Chrono',brand:'Titan',category:'Sport',price:16000,discount_price:13499,stock:15,img:10,movement:'Quartz Chronograph',case_m:'PVD Steel',strap:'Silicone'},
          {id:'watch-titan-5',title:'Titan Raga Viva Rose Gold',brand:'Titan',category:'Classic',price:9800,discount_price:7999,stock:22,img:4,movement:'Quartz',case_m:'Stainless Steel',strap:'Mesh Bracelet'},
          {id:'watch-titan-6',title:'Titan Neo Automatic',brand:'Titan',category:'Classic',price:18500,discount_price:15299,stock:11,img:0,movement:'Automatic',case_m:'Stainless Steel',strap:'Leather'},
          // ── TISSOT (6) ─────────────────────────────────────────────────────
          {id:'watch-tissot-1',title:'Tissot PRX Powermatic 80',brand:'Tissot',category:'Classic',price:49500,discount_price:42999,stock:10,img:12,movement:'Powermatic 80',case_m:'Stainless Steel',strap:'Integrated Steel Bracelet'},
          {id:'watch-tissot-2',title:'Tissot T-Race MotoGP Chrono',brand:'Tissot',category:'Sport',price:52000,discount_price:44999,stock:8,img:17,movement:'Quartz ETA G10.212',case_m:'Stainless Steel',strap:'Silicon'},
          {id:'watch-tissot-3',title:'Tissot Seastar 1000 Diver',brand:'Tissot',category:'Dive',price:58000,discount_price:49999,stock:6,img:16,movement:'Automatic ETA 2824-2',case_m:'Stainless Steel',strap:'Rubber'},
          {id:'watch-tissot-4',title:'Tissot Gentleman Powermatic',brand:'Tissot',category:'Classic',price:62000,discount_price:53999,stock:9,img:3,movement:'Powermatic 80',case_m:'Stainless Steel',strap:'Leather'},
          {id:'watch-tissot-5',title:'Tissot Le Locle Automatic',brand:'Tissot',category:'Luxury',price:78000,discount_price:66999,stock:5,img:8,movement:'Powermatic 80 T006',case_m:'Stainless Steel',strap:'Leather'},
          {id:'watch-tissot-6',title:'Tissot T-Touch Solar Expert',brand:'Tissot',category:'Smart',price:115000,discount_price:98999,stock:4,img:24,movement:'Solar Quartz E83',case_m:'Titanium',strap:'Rubber'},
          // ── RADO (6) ───────────────────────────────────────────────────────
          {id:'watch-rado-1',title:'Rado True Thinline Ceramic',brand:'Rado',category:'Luxury',price:95000,discount_price:82999,stock:5,img:21,movement:'Swiss Quartz ETA 210',case_m:'High-Tech Ceramic',strap:'Ceramic Bracelet'},
          {id:'watch-rado-2',title:'Rado Captain Cook HTC Diver',brand:'Rado',category:'Dive',price:125000,discount_price:107999,stock:4,img:5,movement:'Automatic Calibre 80',case_m:'High-Tech Ceramic',strap:'Rubber'},
          {id:'watch-rado-3',title:'Rado Centrix Sunray Automatic',brand:'Rado',category:'Classic',price:85000,discount_price:71999,stock:7,img:15,movement:'Automatic Calibre 763',case_m:'Stainless Steel',strap:'Steel Bracelet'},
          {id:'watch-rado-4',title:'Rado HyperChrome Chronograph',brand:'Rado',category:'Sport',price:145000,discount_price:124999,stock:3,img:14,movement:'Automatic Calibre 801',case_m:'High-Tech Ceramic',strap:'Ceramic Bracelet'},
          {id:'watch-rado-5',title:'Rado DiaStar Original',brand:'Rado',category:'Luxury',price:110000,discount_price:94999,stock:4,img:2,movement:'Automatic HNE-251',case_m:'Carbide Hardmetal',strap:'Hardmetal Bracelet'},
          {id:'watch-rado-6',title:'Rado True Round Ladies Diamond',brand:'Rado',category:'Classic',price:75000,discount_price:63999,stock:6,img:22,movement:'Swiss Quartz',case_m:'High-Tech Ceramic',strap:'Ceramic Bracelet'},
          // ── CASIO (6) ──────────────────────────────────────────────────────
          {id:'watch-casio-1',title:'Casio G-Shock GA-2100 CasiOak',brand:'Casio',category:'Sport',price:10995,discount_price:8999,stock:30,img:10,movement:'Quartz',case_m:'Carbon Core Guard',strap:'Resin'},
          {id:'watch-casio-2',title:'Casio G-Shock Mudmaster GWG-2000',brand:'Casio',category:'Sport',price:55000,discount_price:46999,stock:7,img:6,movement:'Tough Solar/Atomic',case_m:'Carbon Resin',strap:'Resin + Fabric'},
          {id:'watch-casio-3',title:'Casio Edifice EFR-S572 Solar',brand:'Casio',category:'Classic',price:14995,discount_price:12499,stock:18,img:14,movement:'Solar Quartz',case_m:'Stainless Steel',strap:'Steel Bracelet'},
          {id:'watch-casio-4',title:'Casio Pro Trek PRW-6600',brand:'Casio',category:'Smart',price:28000,discount_price:23999,stock:10,img:9,movement:'GPS Solar',case_m:'Stainless Steel',strap:'Resin'},
          {id:'watch-casio-5',title:'Casio G-Steel GST-B500D',brand:'Casio',category:'Sport',price:19995,discount_price:16999,stock:15,img:23,movement:'Quartz + Bluetooth',case_m:'Carbon Monocoque',strap:'Resin'},
          {id:'watch-casio-6',title:'Casio Vintage Gold Calculator',brand:'Casio',category:'Classic',price:4995,discount_price:3999,stock:40,img:8,movement:'Quartz',case_m:'Gold-Tone Steel',strap:'Resin'},
          // ── GUESS (6) ──────────────────────────────────────────────────────
          {id:'watch-guess-1',title:'Guess Frontier Multi-Function',brand:'Guess',category:'Sport',price:18500,discount_price:14999,stock:20,img:17,movement:'Quartz Chronograph',case_m:'Alloy',strap:'Rubber'},
          {id:'watch-guess-2',title:'Guess Chelsea Rose Gold Ladies',brand:'Guess',category:'Classic',price:12000,discount_price:9499,stock:25,img:4,movement:'Quartz',case_m:'Rose-Gold Alloy',strap:'Metal Bracelet'},
          {id:'watch-guess-3',title:'Guess Atlas Skeleton Auto',brand:'Guess',category:'Classic',price:24000,discount_price:19999,stock:12,img:7,movement:'Automatic',case_m:'Stainless Steel',strap:'Leather'},
          {id:'watch-guess-4',title:'Guess Rigor All-Black PVD',brand:'Guess',category:'Sport',price:16500,discount_price:13499,stock:18,img:10,movement:'Quartz',case_m:'PVD Steel',strap:'Steel Bracelet'},
          {id:'watch-guess-5',title:'Guess Exposure Gold Mesh',brand:'Guess',category:'Classic',price:11000,discount_price:8799,stock:22,img:19,movement:'Quartz',case_m:'Gold-Tone Alloy',strap:'Mesh Bracelet'},
          {id:'watch-guess-6',title:'Guess Venture Aviation Chrono',brand:'Guess',category:'Sport',price:22000,discount_price:18499,stock:13,img:20,movement:'Quartz Chronograph',case_m:'Stainless Steel',strap:'Leather'},
          // ── FOSSIL (6) ─────────────────────────────────────────────────────
          {id:'watch-fossil-1',title:'Fossil Townsman Hand-Wind',brand:'Fossil',category:'Classic',price:18000,discount_price:14999,stock:17,img:7,movement:'Mechanical ME-3132',case_m:'Stainless Steel',strap:'Leather'},
          {id:'watch-fossil-2',title:'Fossil Grant Sunray Blue Auto',brand:'Fossil',category:'Classic',price:22000,discount_price:17999,stock:14,img:15,movement:'Automatic ME-3178',case_m:'Stainless Steel',strap:'Leather'},
          {id:'watch-fossil-3',title:'Fossil Neutra Bauhaus Chrono',brand:'Fossil',category:'Classic',price:16500,discount_price:13499,stock:20,img:0,movement:'Quartz Chronograph',case_m:'Stainless Steel',strap:'Mesh Bracelet'},
          {id:'watch-fossil-4',title:'Fossil Hybrid HR Smart',brand:'Fossil',category:'Smart',price:14995,discount_price:12499,stock:22,img:23,movement:'Hybrid HR',case_m:'Stainless Steel',strap:'Leather'},
          {id:'watch-fossil-5',title:'Fossil Bannon Sport Multi-Function',brand:'Fossil',category:'Sport',price:12500,discount_price:9999,stock:25,img:18,movement:'Quartz FS5236',case_m:'Stainless Steel',strap:'Silicone'},
          {id:'watch-fossil-6',title:'Fossil Carlie Mini Ladies',brand:'Fossil',category:'Classic',price:10000,discount_price:7999,stock:28,img:22,movement:'Quartz',case_m:'Stainless Steel',strap:'Steel Bracelet'},
        ];

        const catDesc: Record<string, string> = {
          Classic: 'A timeless timepiece blending refined elegance with everyday versatility. Features precision movement and scratch-resistant crystal.',
          Sport: 'Built for performance and adventure. Robust construction, 100m water resistance, and luminescent hands.',
          Dive: 'Professional-grade diver with unidirectional rotating bezel and super-luminous hands for legibility underwater.',
          Luxury: 'An expression of horological mastery. Hand-finished case and exhibition caseback for the discerning collector.',
          Smart: 'Cutting-edge technology meets watch design. Solar charging, GPS sync, and multi-timezone support.',
        };

        await dbInstance.run('BEGIN TRANSACTION');
        for (const w of watches) {
          const image_urls = JSON.stringify([IMG[w.img]]);
          const specifications = JSON.stringify({
            movement: w.movement,
            case_material: w.case_m,
            strap_material: w.strap,
            gender: w.category,
          });
          const description = `${w.title} – ${catDesc[w.category] || catDesc['Classic']}`;
          await dbInstance.run(
            `INSERT OR IGNORE INTO products (id, title, brand, description, price, discount_price, stock_count, category, image_urls, specifications) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [w.id, w.title, w.brand, description, w.price, w.discount_price, w.stock, w.category, image_urls, specifications]
          );
        }
        await dbInstance.run('COMMIT');
        console.log(`✅ Seeded ${watches.length} premium watches across 8 brands (Seiko, Citizen, Titan, Tissot, Rado, Casio, Guess, Fossil).`);
      } catch (err) {
        await dbInstance.run('ROLLBACK');
        console.error('Failed to seed products:', err);
      } finally {
        isSeeding = false;
      }
    }

    return dbInstance;
  } catch (error: any) {
    console.error(`Database connection error: ${error.message}`);
    throw error;
  }
}

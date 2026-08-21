const bcrypt = require('bcryptjs');
const db = require('./config/db');

async function seed() {
  await db.initDb();
  console.log('[Seed] Initializing seed data for Geetam Traders...');

  // 1. Seed Admin
  const adminCount = await db.queryOne('SELECT COUNT(*) as count FROM admins');
  if (!adminCount || adminCount.count === 0) {
    const hashedPassword = await bcrypt.hash('Admin@123', 10);
    await db.query(
      'INSERT INTO admins (name, email, password, role, status) VALUES (?, ?, ?, ?, 1)',
      ['Geetam Admin', 'admin@geetamtraders.com', hashedPassword, 'admin']
    );
    console.log('[Seed] Default Admin Created: admin@geetamtraders.com / Admin@123');
  }

  // 2. Seed Categories
  const catCount = await db.queryOne('SELECT COUNT(*) as count FROM product_categories');
  if (!catCount || catCount.count === 0) {
    const categories = [
      {
        name: 'Industrial Electricals & Switchgear',
        slug: 'industrial-electricals-switchgear',
        description: 'High-grade circuit breakers, transformers, distribution panels, and flameproof electrical fittings for government projects.',
        image: 'https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Government & Office Furniture',
        slug: 'government-office-furniture',
        description: 'Ergonomic office desks, executive chairs, storage compactors, and institutional seating solutions.',
        image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Safety & Security Equipment',
        slug: 'safety-security-equipment',
        description: 'PPE kits, industrial helmets, fire extinguishers, CCTV surveillance, and biometric access control systems.',
        image: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Laboratory & Educational Apparatus',
        slug: 'laboratory-educational-apparatus',
        description: 'Precision analytical instruments, scientific testing equipment, glassware, and research lab setups.',
        image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Pipes, Valves & Industrial Hardware',
        slug: 'pipes-valves-industrial-hardware',
        description: 'HDPE pipes, stainless steel valves, flange fittings, and heavy-duty structural hardware components.',
        image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Solar & Renewable Energy Systems',
        slug: 'solar-renewable-energy-systems',
        description: 'GeM verified solar PV panels, hybrid inverters, solar street lights, and institutional green energy setups.',
        image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=600&q=80'
      }
    ];

    for (const c of categories) {
      await db.query(
        'INSERT INTO product_categories (name, slug, description, image, status) VALUES (?, ?, ?, ?, 1)',
        [c.name, c.slug, c.description, c.image]
      );
    }
    console.log('[Seed] Categories seeded.');
  }

  // 3. Seed Products
  const prodCount = await db.queryOne('SELECT COUNT(*) as count FROM products');
  if (!prodCount || prodCount.count === 0) {
    const products = [
      {
        category_id: 1,
        name: '3-Phase Heavy Duty Electrical Distribution Panel Board',
        slug: '3-phase-heavy-duty-electrical-distribution-panel-board',
        short_description: 'Industrial-grade IP65 rated dust & waterproof distribution board built for government power utilities and factories.',
        full_description: 'Geetam Traders provides top-tier 3-Phase Electrical Distribution Panels engineered with heavy-gauge CRCA steel enclosures, copper busbars, and Schneider/ABB circuit breakers. Suitable for PWD, Railways, and CPWD electrical installations.',
        specifications: 'Rated Voltage: 415V AC\nFrequency: 50Hz\nIngress Protection: IP65\nBusbar Material: Electrolytic Grade Copper\nEnclosure: Powder Coated CRCA Steel 2.0mm',
        features: 'Flame-retardant internal wiring\nModular design with spare MCCB slots\nLockable double door protection\nGeM Compliant Specs',
        main_image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
        featured: 1
      },
      {
        category_id: 2,
        name: 'Modular Executive Officer Desk & Storage Suite',
        slug: 'modular-executive-officer-desk-storage-suite',
        short_description: 'Premium termite-proof engineered wood desk with side runner and locking drawers designed for IAS/Government offices.',
        full_description: 'Designed specifically for government offices, secretariats, and public sector undertakings, this desk features wire management raceways, anti-scratch melamine finish, and heavy-duty steel leg supports.',
        specifications: 'Dimensions: 1800mm W x 900mm D x 750mm H\nMaterial: High Density Pre-laminated Particle Board\nColor: Teak / Walnut\nLocking: Central Key Lock Mechanism',
        features: 'Integral wire cable manager grommets\nSide credenza with file drawers\nMSME certified eco-friendly timber',
        main_image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&q=80',
        featured: 1
      },
      {
        category_id: 3,
        name: 'GeM Approved Flameproof High-Bay LED Light 150W',
        slug: 'gem-approved-flameproof-high-bay-led-light-150w',
        short_description: 'Explosion-proof die-cast aluminum high bay LED luminaire certified for hazardous zone 1 & 2 government sites.',
        full_description: 'High efficiency 150W LED High Bay light delivering 150 lm/W lumen output. Features surge protection up to 10kV, toughened glass cover, and IP66 weatherproofing.',
        specifications: 'Power Wattage: 150W\nLumen Output: 22,500 Lumens\nCCT: 5700K Cool White\nCRI: >80\nInput Voltage: 100V - 300V AC',
        features: 'Integrated 10kV surge suppressor\n50,000 hours L70 lifespan\nBIS & GeM registered product',
        main_image: 'https://images.unsplash.com/photo-1565814636199-ae8133055c1c?auto=format&fit=crop&w=800&q=80',
        featured: 1
      },
      {
        category_id: 4,
        name: 'UV-VIS Double Beam Spectrophotometer (Lab Grade)',
        slug: 'uv-vis-double-beam-spectrophotometer-lab-grade',
        short_description: 'High-precision micro-processor optical instrument for university research labs, water testing, and pharma quality control.',
        full_description: 'Geetam Traders supplies advanced UV-VIS Spectrophotometers featuring 190-1100nm wavelength range, 1.0nm spectral bandwidth, USB computer interfacing, and automatic baseline calibration.',
        specifications: 'Wavelength Range: 190 - 1100 nm\nBandwidth: 1.0 nm\nWavelength Accuracy: ±0.3 nm\nPhotometric Range: 0 to 200% T, -0.3 to 3.0 A',
        features: 'Dual quartz cuvettes included\nSoftware suite for quantitative analysis\nISO 9001 certified manufacturing',
        main_image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80',
        featured: 1
      },
      {
        category_id: 5,
        name: 'Industrial Grade Stainless Steel Flanged Ball Valve (PN16)',
        slug: 'industrial-grade-stainless-steel-flanged-ball-valve-pn16',
        short_description: 'Full-port SS316 corrosion resistant ball valve engineered for water works, chemical plants, and municipal tenders.',
        full_description: 'Heavy duty investment cast SS316 body with PTFE seats. Tested to API 598 pressure standards for reliable leak-free operation.',
        specifications: 'Size Range: 1 inch to 12 inch (DN25 - DN300)\nPressure Rating: PN16 / ANSI 150\nBody Material: ASTM A351 CF8M (SS316)\nEnds: Flanged to ANSI B16.5',
        features: 'Anti-static device\nBlowout-proof stem\nISO 5211 mounting pad for automation',
        main_image: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80',
        featured: 0
      },
      {
        category_id: 6,
        name: '50kW Commercial Grid-Tied Solar Inverter',
        slug: '50kw-commercial-grid-tied-solar-inverter',
        short_description: 'High-efficiency 3-phase solar inverter with quad MPPT trackers, remote monitoring wifi kit, and IP65 protection.',
        full_description: 'Geetam Traders solar division supplies top tier grid-tied inverters for government roofs, airports, railway stations, and institutional buildings.',
        specifications: 'Max Output Power: 50,000 W\nMax Efficiency: 98.7%\nMPPT Trackers: 4 Independent Trackers\nCommunication: RS485 / Wi-Fi / Ethernet',
        features: 'Integrated DC isolator switch\nAFCI arc fault protection\nApproved on MNRE & GeM Portals',
        main_image: 'https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&w=800&q=80',
        featured: 1
      }
    ];

    for (const p of products) {
      await db.query(
        `INSERT INTO products (category_id, name, slug, short_description, full_description, specifications, features, main_image, featured, status) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`,
        [p.category_id, p.name, p.slug, p.short_description, p.full_description, p.specifications, p.features, p.main_image, p.featured]
      );
    }
    console.log('[Seed] Products seeded.');
  }

  // 4. Seed Certifications
  const certCount = await db.queryOne('SELECT COUNT(*) as count FROM certifications');
  if (!certCount || certCount.count === 0) {
    const certs = [
      {
        name: 'MSME Udyam Registration Certificate',
        certificate_number: 'UDYAM-RJ-14-0029182',
        description: 'Official Ministry of Micro, Small and Medium Enterprises Govt. of India certification authorizing Geetam Traders as a registered enterprise.',
        certificate_image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
        issued_date: '2020-04-15'
      },
      {
        name: 'ISO 9001:2015 Quality Management System',
        certificate_number: 'ISO/QMS/2022/94821',
        description: 'International quality standard certification for procurement, supply chain distribution, and government tender execution.',
        certificate_image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80',
        issued_date: '2021-08-10'
      },
      {
        name: 'GeM (Government e-Marketplace) Verified Supplier',
        certificate_number: 'GEM-OEM-GT-903819',
        description: 'Primary verified vendor ID on Govt e-Marketplace portal for institutional, PSU, and defense supplies.',
        certificate_image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80',
        issued_date: '2019-11-20'
      },
      {
        name: 'BIS (Bureau of Indian Standards) Certification',
        certificate_number: 'CM/L-8492019',
        description: 'Compliance certificate ensuring all supplied electrical and safety equipment adhere to Indian Standard codes.',
        certificate_image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80',
        issued_date: '2022-01-05'
      }
    ];

    for (const c of certs) {
      await db.query(
        `INSERT INTO certifications (name, certificate_number, description, certificate_image, issued_date, status) 
         VALUES (?, ?, ?, ?, ?, 1)`,
        [c.name, c.certificate_number, c.description, c.certificate_image, c.issued_date]
      );
    }
    console.log('[Seed] Certifications seeded.');
  }

  // 5. Seed Dealers
  const dealerCount = await db.queryOne('SELECT COUNT(*) as count FROM dealers');
  if (!dealerCount || dealerCount.count === 0) {
    const dealers = [
      {
        name: 'Rajesh Sharma',
        company_name: 'Apex Electricals & Hardware Distributors',
        dealer_type: 'Master Distributor',
        logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=200&q=80',
        address: 'Plot 42, Industrial Area Phase II',
        city: 'Jaipur',
        state: 'Rajasthan',
        pincode: '302013',
        phone: '+91 98290 12345',
        email: 'apex.jaipur@geetamtraders-dealers.com',
        website: 'https://apexelectricals.com',
        description: 'Leading distributor for Geetam Traders electrical and solar panels across North Rajasthan.'
      },
      {
        name: 'Sunil Kumar',
        company_name: 'Metro City Institutional Suppliers',
        dealer_type: 'Authorized Dealer',
        logo: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?auto=format&fit=crop&w=200&q=80',
        address: 'Shop 104, Connaught Place Outer Circle',
        city: 'New Delhi',
        state: 'Delhi',
        pincode: '110001',
        phone: '+91 98110 54321',
        email: 'delhi.metro@geetamtraders-dealers.com',
        website: 'https://metrosuppliers.in',
        description: 'Specializes in supplying office furniture and safety kits to CPWD and Delhi Govt departments.'
      },
      {
        name: 'Venkatesh Rao',
        company_name: 'Deccan Scientific & Lab Supplies',
        dealer_type: 'Regional Distributor',
        logo: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=200&q=80',
        address: '12-A SIDCO Industrial Estate',
        city: 'Bengaluru',
        state: 'Karnataka',
        pincode: '560058',
        phone: '+91 99000 87654',
        email: 'deccan.lab@geetamtraders-dealers.com',
        website: 'https://deccanlab.com',
        description: 'Exclusive dealer for laboratory apparatus and educational scientific equipment in South India.'
      },
      {
        name: 'Pradeep Mukherjee',
        company_name: 'Eastern Engineering & Trading Co.',
        dealer_type: 'Authorized Dealer',
        logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=200&q=80',
        address: '58 Brabourne Road, Strand District',
        city: 'Kolkata',
        state: 'West Bengal',
        pincode: '700001',
        phone: '+91 98300 33445',
        email: 'eastern.trading@geetamtraders-dealers.com',
        website: 'https://easterntrading.co.in',
        description: 'Key supplier of industrial pipes, valves, and hardware to Eastern Railway and Haldia Port.'
      }
    ];

    for (const d of dealers) {
      await db.query(
        `INSERT INTO dealers (name, company_name, dealer_type, logo, address, city, state, pincode, phone, email, website, description, status) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`,
        [d.name, d.company_name, d.dealer_type, d.logo, d.address, d.city, d.state, d.pincode, d.phone, d.email, d.website, d.description]
      );
    }
    console.log('[Seed] Dealers seeded.');
  }

  // 6. Seed Gallery
  const galCount = await db.queryOne('SELECT COUNT(*) as count FROM gallery');
  if (!galCount || galCount.count === 0) {
    const galleryItems = [
      {
        title: 'State Power Substation Electrical Installation',
        category: 'Government Supply',
        description: 'Delivery and commissioning of 3-phase switchgear panels for state electricity board project.',
        image_path: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
      },
      {
        title: 'Secretariat Executive Office Furniture Project',
        category: 'Institutional',
        description: 'Modular executive desks and ergonomic seating installed across 5 floors of government complex.',
        image_path: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80'
      },
      {
        title: 'GeM Procurement & Central Warehouse Logistics',
        category: 'Logistics & Warehousing',
        description: 'Central distribution hub dispatching industrial hardware and safety equipment nationwide.',
        image_path: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80'
      },
      {
        title: 'National Water Works Stainless Valve Commissioning',
        category: 'Infrastructure',
        description: 'Heavy duty SS316 flanged valves deployed in municipal water treatment facility.',
        image_path: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80'
      }
    ];

    for (const g of galleryItems) {
      await db.query(
        'INSERT INTO gallery (title, category, description, image_path, status) VALUES (?, ?, ?, ?, 1)',
        [g.title, g.category, g.description, g.image_path]
      );
    }
    console.log('[Seed] Gallery seeded.');
  }

  // 7. Seed Settings
  const defaultSettings = {
    company_name: 'Geetam Traders',
    company_tagline: 'Trusted Government Supplier, Distributor, Dealer & Trading Company',
    phone: '+91 98290 00000',
    alt_phone: '+91 141 2780000',
    email: 'info@geetamtraders.com',
    support_email: 'sales@geetamtraders.com',
    address: 'Geetam Traders Corporate House, Main Commercial Complex, Jaipur, Rajasthan - 302001',
    gem_vendor_id: 'GEM-OEM-GT-903819',
    msme_reg_no: 'UDYAM-RJ-14-0029182',
    iso_cert_no: 'ISO 9001:2015 Certified',
    gstin: '08AAAAA0000A1Z5',
    working_hours: 'Mon - Sat: 9:30 AM - 6:30 PM',
    hero_title: 'Trusted Government Supplier, Distributor & Dealer',
    hero_subtitle: 'Delivering ISO-certified industrial electricals, office furniture, scientific lab apparatus, solar systems, and heavy hardware to government departments, institutions, and businesses across India.'
  };

  for (const [k, v] of Object.entries(defaultSettings)) {
    const exists = await db.queryOne('SELECT id FROM site_settings WHERE setting_key = ?', [k]);
    if (!exists) {
      await db.query('INSERT INTO site_settings (setting_key, setting_value) VALUES (?, ?)', [k, v]);
    }
  }
  console.log('[Seed] Site settings seeded.');

  console.log('[Seed] Seeding completed successfully!');
}

seed().catch(err => {
  console.error('[Seed Error]', err);
});

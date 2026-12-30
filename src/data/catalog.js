export const formatPrice = (amount) =>
  `৳${Number(amount || 0).toLocaleString('en-US')}`;

export const slugifyCategory = (name) =>
  name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export const FALLBACK_IMAGE = '/images/categories/computer.jpg';

export const NAV_CATEGORIES = [
  { name: 'Computer', icon: 'laptop', slug: 'computer' },
  { name: 'Computer Accessories', icon: 'keyboard', slug: 'computer-accessories' },
  { name: 'IT Accessories', icon: 'usb', slug: 'it-accessories' },
  { name: 'PC Build Up', icon: 'cpu', slug: 'pc-build-up' },
  { name: 'CC Camera', icon: 'camera', slug: 'cc-camera' },
  { name: 'Printer', icon: 'printer', slug: 'printer' },
  { name: 'New arrivals', icon: 'sparkles', slug: 'all' },
];

export const CORE_CATEGORIES = [
  {
    name: 'Computer',
    slug: 'computer',
    subtitle: 'Laptops & desktops',
    image: '/images/categories/computer.jpg',
    fallback:
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Computer Accessories',
    slug: 'computer-accessories',
    subtitle: 'Keyboards, mice & more',
    image: '/images/categories/computer-accessories.jpg',
    fallback:
      'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'IT Accessories',
    slug: 'it-accessories',
    subtitle: 'USB hubs & essentials',
    image: '/images/categories/it-accessories.jpg',
    fallback:
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'PC Build Up',
    slug: 'pc-build-up',
    subtitle: 'Build your dream rig',
    image: '/images/categories/pc-build-up.jpg',
    fallback:
      'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'CC Camera',
    slug: 'cc-camera',
    subtitle: 'Smarter security',
    image: '/images/categories/cc-camera.jpg',
    fallback:
      'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Printer',
    slug: 'printer',
    subtitle: 'Print without limits',
    image: '/images/categories/printer.jpg',
    fallback:
      'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Cartridge & Toner',
    slug: 'cartridge-and-toner',
    subtitle: 'Printer supplies',
    image: '/images/categories/cartridge-toner.jpg',
    fallback:
      'https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Networking Cable',
    slug: 'networking-cable',
    subtitle: 'Ethernet & LAN cable',
    image: '/images/categories/networking-cable.jpg',
    fallback:
      'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'iPad & Tablets',
    slug: 'ipad-and-tablets',
    subtitle: 'Work & play anywhere',
    image: '/images/categories/ipad-tablets.jpg',
    fallback:
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Router',
    slug: 'router',
    subtitle: 'Fast home networking',
    image: '/images/categories/router.jpg',
    fallback: '/images/categories/router.jpg',
  },
  {
    name: 'Headphones',
    slug: 'headphones',
    subtitle: 'Immersive sound',
    image: '/images/categories/headphones.jpg',
    fallback:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Laptop Bag',
    slug: 'laptop-bag',
    subtitle: 'Protect your laptop',
    image: '/images/categories/laptop-bag.jpg',
    fallback:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85',
  },
];

export const FEATURED_CATEGORY_TILES = [
  { label: 'Computer Build', icon: 'pc', to: '/pc-builder' },
  { label: 'Laptop', icon: 'laptop', to: '/category/computer' },
  { label: 'Air Conditioner', icon: 'wind', to: '/category/all' },
  { label: 'Desktop', icon: 'monitor', to: '/category/computer' },
  { label: 'Processor', icon: 'cpu', to: '/pc-builder' },
  { label: 'Motherboard', icon: 'circuit', to: '/pc-builder' },
  { label: 'SSD', icon: 'drive', to: '/pc-builder' },
  { label: 'Graphics Card', icon: 'gpu', to: '/category/graphics-cards' },
  { label: 'RAM', icon: 'memory', to: '/pc-builder' },
  { label: 'Television', icon: 'tv', to: '/category/computer' },
  { label: 'Router', icon: 'wifi', to: '/category/router' },
  { label: 'Monitor', icon: 'display', to: '/category/computer' },
  { label: 'Printer', icon: 'printer', to: '/category/printer' },
  { label: 'Air Fryer', icon: 'flame', to: '/category/all' },
  { label: 'Washing Machine', icon: 'waves', to: '/category/all' },
  { label: 'Smart Watch', icon: 'watch', to: '/category/it-accessories' },
  { label: 'WiFi Camera', icon: 'camera', to: '/category/cc-camera' },
];

export const FILTER_TABS = [
  'All',
  'Computer',
  'Computer Accessories',
  'IT Accessories',
  'PC Build Up',
  'Graphics Cards',
  'CC Camera',
  'Printer',
  'Cartridge & Toner',
  'Networking Cable',
  'iPad & Tablets',
  'Router',
  'Headphones',
  'Laptop Bag',
];

const u = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;

export const PRODUCTS = [
  // COMPUTER (4 items)
  {
    id: 1,
    sku: 'CS-LAP-001',
    name: 'AeroBook Pro 14',
    brand: 'ASUS',
    category: 'Computer',
    price: 82900,
    old: 89900,
    badge: '8% OFF',
    stock: 'In stock',
    image: u('photo-1496181133206-80ce9b88a853'),
    description:
      'Sleek 14-inch aluminum ultrabook built for productivity, study, and creative multitasking with all-day battery life and crisp FHD+ display.',
    specs: ['14" FHD+ IPS Anti-Glare Display', '16GB RAM · 512GB NVMe SSD', 'Backlit Keyboard & Wi-Fi 6', '1 Year Official Warranty'],
  },
  {
    id: 2,
    sku: 'CS-MON-003',
    name: 'Vision 27Q Monitor',
    brand: 'Samsung',
    category: 'Computer',
    price: 32400,
    badge: 'BEST SELLER',
    stock: 'In stock',
    image: u('photo-1527443224154-c4a3942d3acf'),
    description:
      'Immersive 27-inch QHD monitor with thin bezels, accurate color reproduction, and smooth refresh rate for work and gaming.',
    specs: ['27" QHD (2560 × 1440) IPS', '165Hz Smooth Refresh Rate', 'HDMI 2.0 & DisplayPort', 'Eye Saver & Flicker Free'],
  },
  {
    id: 14,
    sku: 'CS-LAP-014',
    name: 'IdeaPad Slim 5i 15"',
    brand: 'Lenovo',
    category: 'Computer',
    price: 68500,
    old: 73000,
    badge: '6% OFF',
    stock: 'In stock',
    image: '/images/categories/computer.jpg',
    description:
      'Everyday business and student laptop with Intel Core i5 power, fast NVMe storage, and comfortable full-size keyboard.',
    specs: ['15.6" FHD Anti-Glare Display', 'Intel Core i5 · 8GB RAM · 512GB SSD', 'Rapid Charge Battery', '2 Years Brand Warranty'],
  },
  {
    id: 15,
    sku: 'CS-DSK-015',
    name: 'ProStation Core i7 Desktop',
    brand: 'HP',
    category: 'Computer',
    price: 94500,
    stock: 'Limited stock',
    image: u('photo-1587202372634-32705e3bf49c'),
    description:
      'High-performance office and creator desktop tower with quiet cooling, expandable slots, and dual-monitor output.',
    specs: ['Intel Core i7 14th Gen', '16GB DDR5 · 1TB NVMe SSD', 'Wi-Fi 6 & Gigabit LAN', 'Pre-tested & Ready to Use'],
  },

  // COMPUTER ACCESSORIES (4 items)
  {
    id: 3,
    sku: 'CS-ACC-002',
    name: 'Velocity M75 Wireless Mouse',
    brand: 'Logitech',
    category: 'Computer Accessories',
    price: 4850,
    old: 5400,
    badge: '10% OFF',
    stock: 'In stock',
    image: u('photo-1527814050087-3793815479db'),
    description:
      'Ultra-responsive wireless mouse with ergonomic grip, precision optical tracking, and dual Bluetooth / 2.4GHz connectivity.',
    specs: ['Dual Mode: 2.4GHz & Bluetooth', 'Up to 16,000 DPI Sensor', 'USB-C Fast Charging', 'Ergonomic Lightweight Shell'],
  },
  {
    id: 16,
    sku: 'CS-ACC-016',
    name: 'K380 Multi-Device Keyboard',
    brand: 'Logitech',
    category: 'Computer Accessories',
    price: 3650,
    stock: 'In stock',
    image: u('photo-1587829741301-dc798b83add3'),
    description:
      'Compact Bluetooth keyboard that switches effortlessly between laptop, tablet, and smartphone.',
    specs: ['Connects up to 3 Devices', 'Compact Silent Keys', '24-Month Battery Life', 'Windows / macOS / Android'],
  },
  {
    id: 17,
    sku: 'CS-ACC-017',
    name: 'Pro Desk Mat & Wrist Combo',
    brand: 'Keychron',
    category: 'Computer Accessories',
    price: 2250,
    badge: 'NEW',
    stock: 'In stock',
    image: '/images/categories/computer-accessories.jpg',
    description:
      'Smooth micro-weave extended mouse pad paired with a supportive cushioned wrist rest for long work sessions.',
    specs: ['900 × 400mm Extended Size', 'Anti-Slip Natural Rubber Base', 'Stitched Spill-Resistant Edges', 'Ergonomic Memory Foam Rest'],
  },
  {
    id: 18,
    sku: 'CS-ACC-018',
    name: 'UltraSharp 24" Second Display',
    brand: 'Dell',
    category: 'Computer Accessories',
    price: 21900,
    old: 23500,
    badge: '7% OFF',
    stock: 'In stock',
    image: u('photo-1527443224154-c4a3942d3acf'),
    description:
      'Crisp IPS desktop display with height-adjustable stand, perfect as a primary or dual-screen productivity setup.',
    specs: ['24" FHD IPS 100Hz', 'Height, Tilt & Pivot Stand', 'HDMI, DisplayPort & VGA', 'Low Blue Light ComfortView'],
  },

  // IT ACCESSORIES (4 items)
  {
    id: 4,
    sku: 'CS-KBD-004',
    name: 'Forge K87 Mechanical Keyboard',
    brand: 'Keychron',
    category: 'IT Accessories',
    price: 8900,
    badge: 'HOT',
    stock: 'Limited stock',
    image: u('photo-1587829741301-dc798b83add3'),
    description:
      'Tenkeyless hot-swappable mechanical keyboard tuned for satisfying typing feel across macOS and Windows setups.',
    specs: ['87-Key TKL Compact Layout', 'Hot-Swappable Mechanical Switches', 'USB-C Wired & Bluetooth 5.1', 'White Backlight with Aluminum Frame'],
  },
  {
    id: 8,
    sku: 'CS-CAM-008',
    name: 'Creator 4K USB Hub & Dock',
    brand: 'Anker',
    category: 'IT Accessories',
    price: 7500,
    stock: 'In stock',
    image: '/images/categories/it-accessories.jpg',
    description:
      'All-in-one 8-in-1 USB-C docking hub with 4K HDMI output, Gigabit Ethernet, SD card reader, and 100W pass-through charging.',
    specs: ['4K 60Hz HDMI Output', '100W PD Fast Pass-Through', '3 × USB 3.0 + SD/microSD', 'Durable Aluminum Enclosure'],
  },
  {
    id: 19,
    sku: 'CS-SSD-019',
    name: 'Portable NVMe SSD 1TB',
    brand: 'Samsung',
    category: 'IT Accessories',
    price: 11800,
    old: 12900,
    badge: '8% OFF',
    stock: 'In stock',
    image: u('photo-1597872200969-2b65d56bd16b'),
    description:
      'Pocket-sized external NVMe solid state drive delivering blazing transfer speeds for video creators and backups.',
    specs: ['1TB High-Speed Storage', 'Up to 1,050 MB/s Read/Write', 'USB-C 3.2 Gen 2', 'Shock-Resistant Aluminum Body'],
  },
  {
    id: 20,
    sku: 'CS-PWR-020',
    name: '65W GaN Fast Charger',
    brand: 'Anker',
    category: 'IT Accessories',
    price: 3450,
    stock: 'In stock',
    image: u('photo-1624705002806-5d72df19c3ad'),
    description:
      'Compact 3-port GaN wall charger capable of powering laptops, tablets, and phones simultaneously.',
    specs: ['65W Total Output', '2 × USB-C + 1 × USB-A', 'ActiveShield Thermal Protection', 'Foldable Travel Plug'],
  },

  // PC BUILD UP (4 items)
  {
    id: 9,
    sku: 'CS-CAS-009',
    name: 'Titan RGB Gaming Case',
    brand: 'Deepcool',
    category: 'PC Build Up',
    price: 6900,
    badge: 'BEST SELLER',
    stock: 'In stock',
    image: u('photo-1587202372634-32705e3bf49c'),
    description:
      'High-airflow mid-tower ATX chassis with tempered glass side panel and pre-installed ARGB cooling fans.',
    specs: ['Tempered Glass Side Panel', '4 × Pre-Installed ARGB Fans', 'Supports ATX / Micro-ATX / ITX', 'Clean Cable Management Channels'],
  },
  {
    id: 21,
    sku: 'CS-CPU-021',
    name: 'Intel Core i5 14400F',
    brand: 'Intel',
    category: 'PC Build Up',
    price: 20500,
    stock: 'In stock',
    image: u('photo-1591799264318-7e6ef8ddb7ea'),
    description:
      '10-core desktop processor delivering strong gaming and multitasking performance on LGA1700 motherboards.',
    specs: ['10 Cores / 16 Threads', 'Up to 4.7 GHz Turbo Boost', 'LGA1700 Socket', '3 Years Warranty'],
  },
  {
    id: 22,
    sku: 'CS-MBD-022',
    name: 'B550M Pro Wi-Fi Motherboard',
    brand: 'MSI',
    category: 'PC Build Up',
    price: 15400,
    stock: 'In stock',
    image: u('photo-1518770660439-4636190af475'),
    description:
      'Reliable AM4 micro-ATX motherboard featuring built-in Wi-Fi, reinforced PCIe slot, and fast M.2 NVMe support.',
    specs: ['AMD AM4 Socket · DDR4', 'Dual M.2 NVMe Slots', 'Built-in Wi-Fi & Bluetooth', 'Extended Heatsink Design'],
  },
  {
    id: 23,
    sku: 'CS-RAM-023',
    name: 'Vengeance 32GB DDR5 Kit',
    brand: 'Corsair',
    category: 'PC Build Up',
    price: 10500,
    old: 11400,
    badge: '8% OFF',
    stock: 'In stock',
    image: u('photo-1562976540-1502c2145186'),
    description:
      'High-frequency dual-channel DDR5 memory kit engineered for smooth creative workloads and modern gaming rigs.',
    specs: ['32GB (2 × 16GB) Kit', '5600MHz DDR5 Speed', 'Low-Profile Aluminum Spreader', 'Lifetime Limited Warranty'],
  },

  // GRAPHICS CARDS (3 items)
  {
    id: 5,
    sku: 'CS-GPU-005',
    name: 'RTX Creator 4060 Graphics Card',
    brand: 'NVIDIA',
    category: 'Graphics Cards',
    price: 42600,
    old: 45900,
    badge: '7% OFF',
    stock: 'In stock',
    image: u('photo-1591488320449-011701bb6704'),
    description:
      'Powerful RTX graphics card built for modern 1080p/1440p gaming, GPU-accelerated video editing, and 3D rendering.',
    specs: ['8GB GDDR6 Memory', 'Hardware Ray Tracing & DLSS', 'Dual-Fan Silent Cooling', 'PCIe 4.0 x16 Interface'],
  },
  {
    id: 24,
    sku: 'CS-GPU-024',
    name: 'RX 7600 Gaming 8GB',
    brand: 'AMD',
    category: 'Graphics Cards',
    price: 39400,
    stock: 'In stock',
    image: u('photo-1555617981-dac3880eac6e'),
    description:
      'Value-packed 1080p gaming GPU with FSR upscaling support, efficient cooling, and crisp AV1 video encoding.',
    specs: ['8GB GDDR6 Memory', 'AMD FidelityFX Super Resolution', 'PCIe 4.0 Support', '3 Years Official Warranty'],
  },
  {
    id: 25,
    sku: 'CS-GPU-025',
    name: 'RTX 4070 Dual OC 12GB',
    brand: 'NVIDIA',
    category: 'Graphics Cards',
    price: 72500,
    badge: 'PRO CHOICE',
    stock: 'Limited stock',
    image: u('photo-1591488320449-011701bb6704'),
    description:
      'High-end 1440p & 4K creator GPU designed for demanding 3D rendering, AI workflows, and ultra-settings gaming.',
    specs: ['12GB GDDR6X Memory', 'DLSS 3 Frame Generation', 'Reinforced Backplate', 'Dual Axial-Tech Fans'],
  },

  // CC CAMERA (3 items)
  {
    id: 10,
    sku: 'CS-SEC-010',
    name: 'SecureView C200 Camera',
    brand: 'Hikvision',
    category: 'CC Camera',
    price: 4300,
    badge: 'BEST SELLER',
    stock: 'In stock',
    image: u('photo-1557597774-9d273605dfa9'),
    description:
      'Smart indoor/outdoor Wi-Fi security camera featuring crisp HD night vision, motion alerts, and mobile viewing.',
    specs: ['1080p Full HD Sensor', 'Smart IR Night Vision (up to 30m)', 'Two-Way Audio & Motion Alerts', 'Weather-Resistant IP66 Body'],
  },
  {
    id: 26,
    sku: 'CS-SEC-026',
    name: 'VisionGuard 360° Dome Cam',
    brand: 'Dahua',
    category: 'CC Camera',
    price: 5200,
    stock: 'In stock',
    image: '/images/categories/cc-camera.jpg',
    description:
      'Pan-and-tilt indoor dome camera providing full-room coverage with smart human detection and cloud/SD storage.',
    specs: ['2K QHD Resolution', '360° Horizontal Pan Coverage', 'Instant Phone Notifications', 'MicroSD up to 256GB'],
  },
  {
    id: 27,
    sku: 'CS-SEC-027',
    name: 'ProKit 4-Camera NVR Set',
    brand: 'Hikvision',
    category: 'CC Camera',
    price: 24900,
    old: 27500,
    badge: '9% OFF',
    stock: 'In stock',
    image: u('photo-1557597774-9d273605dfa9'),
    description:
      'Complete 4-camera security bundle with night-vision IP cameras and central NVR recorder for homes and shops.',
    specs: ['4 × Weatherproof IP Cameras', '4-Channel PoE NVR Box', 'Remote Live View App', 'Full Installation Kit'],
  },

  // PRINTER (3 items)
  {
    id: 11,
    sku: 'CS-PRT-011',
    name: 'LaserPrint M120 Printer',
    brand: 'HP',
    category: 'Printer',
    price: 18400,
    stock: 'In stock',
    image: u('photo-1612815154858-60aa4c59eaa6'),
    description:
      'Compact monochrome laser printer designed for fast, sharp document output in home offices and small businesses.',
    specs: ['Up to 22 ppm Print Speed', 'Sharp 600 × 600 dpi Output', 'Compact Desk-Friendly Footprint', 'USB & Wireless Direct'],
  },
  {
    id: 28,
    sku: 'CS-PRT-028',
    name: 'EcoTank Color All-in-One',
    brand: 'Epson',
    category: 'Printer',
    price: 23500,
    old: 25200,
    badge: '7% OFF',
    stock: 'In stock',
    image: '/images/categories/printer.jpg',
    description:
      'Low-cost refillable ink tank printer supporting wireless print, scan, and copy for families and offices.',
    specs: ['Print, Scan & Copy', 'Ultra-High Yield Ink Tanks', 'Wi-Fi & Mobile Printing', '1 Year Official Warranty'],
  },
  {
    id: 29,
    sku: 'CS-PRT-029',
    name: 'PIXMA Wireless Office Printer',
    brand: 'Canon',
    category: 'Printer',
    price: 14900,
    stock: 'In stock',
    image: u('photo-1612815154858-60aa4c59eaa6'),
    description:
      'Sleek color inkjet printer ideal for school assignments, photo prints, and crisp everyday office sheets.',
    specs: ['Borderless Photo Printing', 'Wi-Fi Direct Connectivity', 'Low Noise Operation', 'Energy-Saving Auto Off'],
  },

  // CARTRIDGE & TONER (3 items)
  {
    id: 12,
    sku: 'CS-INK-012',
    name: 'PrintMax Ink Cartridge',
    brand: 'Canon',
    category: 'Cartridge & Toner',
    price: 1650,
    stock: 'In stock',
    image: u('photo-1586953208448-b95a79798f07'),
    description:
      'Reliable high-yield ink cartridge engineered for smudge-free text and consistent everyday printing.',
    specs: ['Rich Black Pigment Ink', 'Consistent High Page Yield', 'Easy Snap-In Installation', 'Quality Checked Authenticity'],
  },
  {
    id: 13,
    sku: 'CS-TNR-013',
    name: 'LaserJet 85A Toner',
    brand: 'HP',
    category: 'Cartridge & Toner',
    price: 1950,
    badge: 'BEST SELLER',
    stock: 'In stock',
    image: '/images/categories/cartridge-toner.jpg',
    description:
      'Precision-formulated black laser toner cartridge producing crisp office documents page after page.',
    specs: ['Approx. 1,600 Page Yield', 'Crisp Laser Text Clarity', 'Leak-Free Sealed Cartridge', 'Compatible with Popular LaserJets'],
  },
  {
    id: 30,
    sku: 'CS-INK-030',
    name: 'Epson 003 4-Color Ink Pack',
    brand: 'Epson',
    category: 'Cartridge & Toner',
    price: 2650,
    stock: 'In stock',
    image: u('photo-1586953208448-b95a79798f07'),
    description:
      'Complete 4-bottle refill kit (Black, Cyan, Magenta, Yellow) for vivid color prints at ultra-low cost per page.',
    specs: ['4 Original Refill Bottles', 'Spill-Free Keyed Nozzle', 'Vivid Fade-Resistant Color', 'Up to 4,500 Black Pages'],
  },

  // NETWORKING CABLE (3 items)
  {
    id: 31,
    sku: 'CS-CBL-031',
    name: 'Cat6 Gigabit Patch Cable 10m',
    brand: 'UGREEN',
    category: 'Networking Cable',
    price: 750,
    stock: 'In stock',
    image: '/images/categories/networking-cable.jpg',
    description:
      'Braided high-speed Cat6 Ethernet cable delivering stable gigabit speeds for gaming PCs, routers, and consoles.',
    specs: ['Up to 1Gbps / 250MHz', 'Pure Copper Core', 'Gold-Plated RJ45 Connectors', 'Tangle-Free Jacket'],
  },
  {
    id: 32,
    sku: 'CS-CBL-032',
    name: 'Cat6A Shielded LAN Cable 20m',
    brand: 'D-Link',
    category: 'Networking Cable',
    price: 1450,
    badge: 'HOT',
    stock: 'In stock',
    image: u('photo-1544197150-b99a580bb7a8'),
    description:
      'Heavy-duty shielded Ethernet cable built for interference-free 10Gbps office and home studio runs.',
    specs: ['Supports up to 10Gbps', 'Foil-Shielded STP Design', 'Snagless Boot Protection', '20 Meter Length'],
  },
  {
    id: 33,
    sku: 'CS-CBL-033',
    name: 'Flat Cat6 Ethernet Cable 5m',
    brand: 'Vention',
    category: 'Networking Cable',
    price: 490,
    stock: 'In stock',
    image: '/images/categories/networking-cable.jpg',
    description:
      'Ultra-thin flat Ethernet cable that tucks easily under carpets and along baseboards for clean setups.',
    specs: ['Flat Low-Profile Design', 'Gigabit Ready Speed', 'Durable PVC Sheath', '5 Meter Length'],
  },

  // iPAD & TABLETS (3 items)
  {
    id: 7,
    sku: 'CS-TAB-007',
    name: 'Slate Tab 11',
    brand: 'Xiaomi',
    category: 'iPad & Tablets',
    price: 36700,
    badge: 'BEST SELLER',
    stock: 'In stock',
    image: u('photo-1544244015-0df4b3ffc6b0'),
    description:
      'Thin, vibrant 11-inch tablet ideal for streaming, note-taking, online classes, and lightweight productivity on the go.',
    specs: ['11" 2.8K 120Hz Display', '8GB RAM · 256GB Storage', 'Quad Dolby Atmos Speakers', '8840mAh All-Day Battery'],
  },
  {
    id: 34,
    sku: 'CS-TAB-034',
    name: 'Galaxy Tab S9 FE',
    brand: 'Samsung',
    category: 'iPad & Tablets',
    price: 54900,
    old: 58500,
    badge: '6% OFF',
    stock: 'In stock',
    image: '/images/categories/ipad-tablets.jpg',
    description:
      'Water-resistant creative tablet featuring S Pen included in the box for sketching, PDF annotation, and work.',
    specs: ['10.9" 90Hz Vision Booster', 'S Pen Included', 'IP68 Water & Dust Resistant', '8,000mAh Fast-Charge Battery'],
  },
  {
    id: 35,
    sku: 'CS-TAB-035',
    name: 'iPad 10th Gen 64GB Wi-Fi',
    brand: 'Apple',
    category: 'iPad & Tablets',
    price: 49500,
    stock: 'Limited stock',
    image: u('photo-1544244015-0df4b3ffc6b0'),
    description:
      'All-screen 10.9-inch Liquid Retina iPad powered by the A14 Bionic chip for smooth creativity and everyday apps.',
    specs: ['10.9" Liquid Retina Display', 'Apple A14 Bionic Chip', '12MP Ultra Wide Front Camera', 'USB-C & Touch ID'],
  },

  // ROUTER (3 items) — fixed broken Unsplash image!
  {
    id: 6,
    sku: 'CS-NET-006',
    name: 'Mesh Router AX3000',
    brand: 'TP-Link',
    category: 'Router',
    price: 9800,
    badge: 'BEST SELLER',
    stock: 'In stock',
    image: '/images/categories/router.jpg',
    description:
      'Dual-band Wi-Fi 6 router delivering fast, stable coverage across multi-room homes and busy offices.',
    specs: ['Wi-Fi 6 Dual Band up to 3Gbps', '4 High-Gain External Antennas', 'Gigabit WAN & LAN Ports', 'WPA3 Network Security'],
  },
  {
    id: 36,
    sku: 'CS-NET-036',
    name: 'Archer C6 AC1200 Dual Band',
    brand: 'TP-Link',
    category: 'Router',
    price: 3450,
    old: 3900,
    badge: '11% OFF',
    stock: 'In stock',
    image: u('photo-1544197150-b99a580bb7a8'),
    description:
      'Reliable AC1200 dual-band wireless router with MU-MIMO technology for smooth HD streaming and online classes.',
    specs: ['AC1200 Dual-Band Wi-Fi', '4 External + 1 Internal Antenna', 'Full Gigabit Ports', 'Easy Tether App Setup'],
  },
  {
    id: 37,
    sku: 'CS-NET-037',
    name: 'RT-AX57 Gaming Wi-Fi 6',
    brand: 'ASUS',
    category: 'Router',
    price: 11900,
    badge: 'NEW',
    stock: 'In stock',
    image: '/images/categories/router.jpg',
    description:
      'Next-gen AiMesh-compatible router tuned for low-latency gaming, 4K streaming, and smart home protection.',
    specs: ['AX3000 Wi-Fi 6 Speed', 'AiMesh Whole-Home Support', 'Built-in Lifetime Security', 'Dedicated Gaming Port'],
  },

  // HEADPHONES (3 items)
  {
    id: 38,
    sku: 'CS-AUD-038',
    name: 'SoundPro ANC Wireless',
    brand: 'Sony',
    category: 'Headphones',
    price: 14900,
    old: 16500,
    badge: '10% OFF',
    stock: 'In stock',
    image: u('photo-1505740420928-5e560c06d30e'),
    description:
      'Over-ear wireless headphones with active noise cancellation, plush memory foam cushions, and 35-hour battery.',
    specs: ['Active Noise Cancellation', '35-Hour Battery Life', 'Multipoint Bluetooth 5.2', 'Fast USB-C Charging'],
  },
  {
    id: 39,
    sku: 'CS-AUD-039',
    name: 'HyperPulse RGB Headset',
    brand: 'Logitech',
    category: 'Headphones',
    price: 5900,
    badge: 'HOT',
    stock: 'In stock',
    image: '/images/categories/headphones.jpg',
    description:
      'Lightweight gaming headset with crystal-clear flip-to-mute microphone and 7.1 surround sound immersion.',
    specs: ['50mm Precision Audio Drivers', 'Flip-to-Mute Boom Mic', 'Breathable Mesh Ear Cups', 'USB & 3.5mm Compatible'],
  },
  {
    id: 40,
    sku: 'CS-AUD-040',
    name: 'Studio Buds True Wireless',
    brand: 'Anker',
    category: 'Headphones',
    price: 4200,
    stock: 'In stock',
    image: u('photo-1505740420928-5e560c06d30e'),
    description:
      'Compact wireless earbuds tuned for balanced bass, clear calls, and sweat-resistant everyday wear.',
    specs: ['Up to 32 Hours with Case', 'AI Clear Voice Calls', 'IPX5 Water Resistant', 'Low-Latency Game Mode'],
  },

  // LAPTOP BAG (3 items)
  {
    id: 41,
    sku: 'CS-BAG-041',
    name: 'UrbanTech 15.6" Backpack',
    brand: 'Lenovo',
    category: 'Laptop Bag',
    price: 2950,
    badge: 'BEST SELLER',
    stock: 'In stock',
    image: u('photo-1553062407-98eeb64c6a62'),
    description:
      'Water-repellent commuter backpack with padded 15.6" laptop compartment, hidden pocket, and luggage strap.',
    specs: ['Fits up to 15.6" Laptops', 'Water-Repellent Oxford Fabric', 'External USB Charging Port', 'Ergonomic Padded Straps'],
  },
  {
    id: 42,
    sku: 'CS-BAG-042',
    name: 'Executive Slim Laptop Sleeve',
    brand: 'ASUS',
    category: 'Laptop Bag',
    price: 1650,
    stock: 'In stock',
    image: '/images/categories/laptop-bag.jpg',
    description:
      'Minimalist shock-absorbing laptop sleeve with soft fleece interior and front zipper pocket for charger & mouse.',
    specs: ['Fits 13"–14.5" Ultrabooks', '360° Shock-Proof Padding', 'Front Accessory Pocket', 'Splash-Proof Exterior'],
  },
  {
    id: 43,
    sku: 'CS-BAG-043',
    name: 'TravelPro 17" Hard-Shell Pack',
    brand: 'Dell',
    category: 'Laptop Bag',
    price: 4450,
    old: 4950,
    badge: '10% OFF',
    stock: 'In stock',
    image: u('photo-1553062407-98eeb64c6a62'),
    description:
      'Spacious travel-ready gaming & creator backpack built to protect large 17-inch laptops and camera gear.',
    specs: ['Fits up to 17.3" Laptops', 'Weather-Resistant Base', 'Dedicated Tablet & Gear Zones', 'Breathable Air-Mesh Back'],
  },
];

export const BRANDS = ['ASUS', 'SAMSUNG', 'logitech', 'LENOVO', 'TP-Link', 'KEYCHRON'];

export const WHY_PILLARS = [
  {
    num: '01',
    title: 'Quality products',
    desc: 'Curated essentials from brands you know.',
  },
  {
    num: '02',
    title: 'Human support',
    desc: 'Helpful advice when choosing the right gear.',
  },
  {
    num: '03',
    title: 'Secure shopping',
    desc: 'Clear, considered experiences at every step.',
  },
  {
    num: '04',
    title: 'Fair value',
    desc: 'Competitive pricing, clearly presented.',
  },
  {
    num: '05',
    title: 'Reliable service',
    desc: 'Built around long-term customer confidence.',
  },
];

const pcImg = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=640&q=82`;

export const PC_BUILDER_STEPS = [
  {
    id: 'processor',
    label: 'Processor',
    required: true,
    description: 'The main performance engine of your PC.',
    options: [
      {
        id: 'builder-cpu-ryzen5',
        name: 'AMD Ryzen 5 5600',
        brand: 'AMD',
        price: 13900,
        image: pcImg('photo-1555617981-dac3880eac6e'),
        details: '6 cores · Up to 4.4 GHz',
      },
      {
        id: 'builder-cpu-i5',
        name: 'Intel Core i5 14400F',
        brand: 'Intel',
        price: 20500,
        image: pcImg('photo-1591799264318-7e6ef8ddb7ea'),
        details: '10 cores · Up to 4.7 GHz',
      },
    ],
  },
  {
    id: 'motherboard',
    label: 'Motherboard',
    required: true,
    description: 'Connects every component in your build.',
    options: [
      {
        id: 'builder-board-b550',
        name: 'B550M Wi-Fi Motherboard',
        brand: 'MSI',
        price: 15400,
        image: pcImg('photo-1518770660439-4636190af475'),
        details: 'AM4 · DDR4 · Wi-Fi',
      },
      {
        id: 'builder-board-b760',
        name: 'B760M DDR5 Motherboard',
        brand: 'Gigabyte',
        price: 18900,
        image: pcImg('photo-1555617981-dac3880eac6e'),
        details: 'LGA1700 · DDR5 · M.2',
      },
    ],
  },
  {
    id: 'memory',
    label: 'Memory (RAM)',
    required: true,
    description: 'Keeps apps and games running smoothly.',
    options: [
      {
        id: 'builder-ram-16',
        name: '16GB DDR4 3200MHz Kit',
        brand: 'Kingston',
        price: 5200,
        image: pcImg('photo-1562976540-1502c2145186'),
        details: '2 × 8GB · Dual channel',
      },
      {
        id: 'builder-ram-32',
        name: '32GB DDR5 5600MHz Kit',
        brand: 'Corsair',
        price: 10500,
        image: pcImg('photo-1562976540-1502c2145186'),
        details: '2 × 16GB · Dual channel',
      },
    ],
  },
  {
    id: 'storage',
    label: 'Storage',
    required: true,
    description: 'Fast storage for Windows, games and files.',
    options: [
      {
        id: 'builder-ssd-500',
        name: '500GB NVMe SSD',
        brand: 'Lexar',
        price: 4600,
        image: pcImg('photo-1597872200969-2b65d56bd16b'),
        details: 'PCIe 3.0 · M.2',
      },
      {
        id: 'builder-ssd-1tb',
        name: '1TB NVMe SSD',
        brand: 'Samsung',
        price: 7900,
        image: pcImg('photo-1597872200969-2b65d56bd16b'),
        details: 'PCIe 4.0 · M.2',
      },
    ],
  },
  {
    id: 'graphics',
    label: 'Graphics Card',
    required: false,
    description: 'Optional for creative work and gaming.',
    options: [
      {
        id: 'builder-gpu-rtx4060',
        name: 'RTX 4060 8GB Graphics Card',
        brand: 'NVIDIA',
        price: 44800,
        image: pcImg('photo-1591488320449-011701bb6704'),
        details: '8GB GDDR6 · Ray tracing',
      },
      {
        id: 'builder-gpu-rx7600',
        name: 'RX 7600 8GB Graphics Card',
        brand: 'AMD',
        price: 39400,
        image: pcImg('photo-1591488320449-011701bb6704'),
        details: '8GB GDDR6 · FSR',
      },
    ],
  },
  {
    id: 'power',
    label: 'Power Supply',
    required: true,
    description: 'Clean, reliable power for your components.',
    options: [
      {
        id: 'builder-psu-550',
        name: '550W 80+ Bronze Power Supply',
        brand: 'DeepCool',
        price: 5800,
        image: pcImg('photo-1624705002806-5d72df19c3ad'),
        details: '80+ Bronze · 120mm fan',
      },
      {
        id: 'builder-psu-650',
        name: '650W 80+ Gold Power Supply',
        brand: 'Cooler Master',
        price: 9800,
        image: pcImg('photo-1624705002806-5d72df19c3ad'),
        details: '80+ Gold · Fully modular',
      },
    ],
  },
  {
    id: 'casing',
    label: 'PC Casing',
    required: true,
    description: 'Protects your components and defines your setup.',
    options: [
      {
        id: 'builder-case-airflow',
        name: 'Airflow Mid Tower Case',
        brand: 'Antec',
        price: 5100,
        image: pcImg('photo-1587202372634-32705e3bf49c'),
        details: 'Tempered glass · 3 fans',
      },
      {
        id: 'builder-case-rgb',
        name: 'RGB Gaming Mid Tower Case',
        brand: 'DeepCool',
        price: 6900,
        image: pcImg('photo-1587202372634-32705e3bf49c'),
        details: 'Tempered glass · ARGB fans',
      },
    ],
  },
  {
    id: 'monitor',
    label: 'Monitor',
    required: false,
    description: 'Optional display for your completed setup.',
    options: [
      {
        id: 'builder-monitor-24',
        name: '24-inch IPS Full HD Monitor',
        brand: 'LG',
        price: 17400,
        image: pcImg('photo-1527443224154-c4a3942d3acf'),
        details: '100Hz · IPS panel',
      },
      {
        id: 'builder-monitor-27',
        name: '27-inch QHD Gaming Monitor',
        brand: 'Samsung',
        price: 32400,
        image: pcImg('photo-1527443224154-c4a3942d3acf'),
        details: '165Hz · QHD panel',
      },
    ],
  },
];

export const HELP_FAQS = [
  {
    id: 'faq-1',
    category: 'Orders & Delivery',
    question: 'How can I check my order status?',
    answer:
      'Open My Orders from the Account menu to view the latest status and order details.',
  },
  {
    id: 'faq-2',
    category: 'Orders & Delivery',
    question: 'How do I cancel an order?',
    answer:
      'Pending orders may be eligible for cancellation. Open the order details and use Cancel order when the option is available.',
  },
  {
    id: 'faq-3',
    category: 'Payment & Refunds',
    question: 'Which payment methods are available?',
    answer:
      'Available payment methods are shown during checkout. Currently Cash on Delivery is supported. If a payment option is missing, contact support before placing the order.',
  },
  {
    id: 'faq-4',
    category: 'Payment & Refunds',
    question: 'How can I ask about a refund?',
    answer:
      'Contact support with your order ID. Refund eligibility and timing depend on the confirmed store policy and payment method.',
  },
  {
    id: 'faq-5',
    category: 'Warranty',
    question: 'How do I get product warranty help?',
    answer:
      'Keep your order information and product documents, then contact support for warranty guidance for the specific product.',
  },
  {
    id: 'faq-6',
    category: 'Returns & Exchanges',
    question: 'How do I request a return or exchange?',
    answer:
      'Contact support with your order ID and reason. The team will confirm whether the request meets the current store policy.',
  },
];

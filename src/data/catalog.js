export const formatPrice = (amount) =>
  `৳${Number(amount || 0).toLocaleString('en-US')}`;

export const slugifyCategory = (name) =>
  name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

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
    fallback:
      'https://images.unsplash.com/photo-1606904825846-64727b3aae35?auto=format&fit=crop&w=900&q=85',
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
  'CC Camera',
  'Printer',
  'Cartridge & Toner',
  'Networking Cable',
  'iPad & Tablets',
  'Router',
  'Headphones',
  'Laptop Bag',
];

export const PRODUCTS = [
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
    image:
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85',
    description:
      'Sleek 14-inch aluminum ultrabook built for productivity, study, and creative multitasking with all-day battery life and crisp FHD+ display.',
    specs: ['14" FHD+ IPS Anti-Glare Display', '16GB RAM · 512GB NVMe SSD', 'Backlit Keyboard & Wi-Fi 6', '1 Year Official Warranty'],
  },
  {
    id: 2,
    sku: 'CS-ACC-002',
    name: 'Velocity M75 Wireless',
    brand: 'Logitech',
    category: 'Computer Accessories',
    price: 4850,
    old: 5400,
    badge: 'DEMO DEAL',
    stock: 'In stock',
    image:
      'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=85',
    description:
      'Ultra-responsive wireless mouse with ergonomic grip, precision optical tracking, and dual Bluetooth / 2.4GHz connectivity.',
    specs: ['Dual Mode: 2.4GHz & Bluetooth', 'Up to 16,000 DPI Sensor', 'USB-C Fast Charging', 'Ergonomic Lightweight Shell'],
  },
  {
    id: 3,
    sku: 'CS-MON-003',
    name: 'Vision 27Q Monitor',
    brand: 'Samsung',
    category: 'Computer',
    price: 32400,
    stock: 'In stock',
    image:
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=85',
    description:
      'Immersive 27-inch QHD monitor with thin bezels, accurate color reproduction, and smooth refresh rate for work and gaming.',
    specs: ['27" QHD (2560 × 1440) IPS', '165Hz Smooth Refresh Rate', 'HDMI 2.0 & DisplayPort', 'Eye Saver & Flicker Free'],
  },
  {
    id: 4,
    sku: 'CS-KBD-004',
    name: 'Forge K87 Mechanical',
    brand: 'Keychron',
    category: 'IT Accessories',
    price: 8900,
    stock: 'Limited stock',
    image:
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85',
    description:
      'Tenkeyless hot-swappable mechanical keyboard tuned for satisfying typing feel across macOS and Windows setups.',
    specs: ['87-Key TKL Compact Layout', 'Hot-Swappable Mechanical Switches', 'USB-C Wired & Bluetooth 5.1', 'White Backlight with Aluminum Frame'],
  },
  {
    id: 5,
    sku: 'CS-GPU-005',
    name: 'RTX Creator Graphics Card',
    brand: 'NVIDIA',
    category: 'Graphics Cards',
    price: 42600,
    old: 45900,
    badge: 'DEMO DEAL',
    stock: 'In stock',
    image:
      'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=900&q=85',
    description:
      'Powerful RTX graphics card built for modern 1080p/1440p gaming, GPU-accelerated video editing, and 3D rendering.',
    specs: ['8GB GDDR6 Memory', 'Hardware Ray Tracing & DLSS', 'Dual-Fan Silent Cooling', 'PCIe 4.0 x16 Interface'],
  },
  {
    id: 6,
    sku: 'CS-NET-006',
    name: 'Mesh Router AX3000',
    brand: 'TP-Link',
    category: 'Router',
    price: 9800,
    stock: 'In stock',
    image:
      'https://images.unsplash.com/photo-1606904825846-64727b3aae35?auto=format&fit=crop&w=900&q=85',
    description:
      'Dual-band Wi-Fi 6 router delivering fast, stable coverage across multi-room homes and busy offices.',
    specs: ['Wi-Fi 6 Dual Band up to 3Gbps', '4 High-Gain External Antennas', 'Gigabit WAN & LAN Ports', 'WPA3 Network Security'],
  },
  {
    id: 7,
    sku: 'CS-TAB-007',
    name: 'Slate Tab 11',
    brand: 'Xiaomi',
    category: 'iPad & Tablets',
    price: 36700,
    stock: 'In stock',
    image:
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=85',
    description:
      'Thin, vibrant 11-inch tablet ideal for streaming, note-taking, online classes, and lightweight productivity on the go.',
    specs: ['11" 2.8K 120Hz Display', '8GB RAM · 256GB Storage', 'Quad Dolby Atmos Speakers', '8840mAh All-Day Battery'],
  },
  {
    id: 8,
    sku: 'CS-CAM-008',
    name: 'Creator 4K Webcam',
    brand: 'Anker',
    category: 'IT Accessories',
    price: 7500,
    stock: 'In stock',
    image:
      'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=900&q=85',
    description:
      'Crystal-clear 4K USB webcam with AI auto-framing, low-light optimization, and dual noise-reducing microphones.',
    specs: ['4K UHD 30fps Video Capture', 'Built-in Privacy Shutter', 'Dual Noise-Cancelling Mics', 'Plug-and-Play USB-C'],
  },
  {
    id: 9,
    sku: 'CS-CAS-009',
    name: 'Titan RGB Gaming Case',
    brand: 'Deepcool',
    category: 'PC Build Up',
    price: 6900,
    stock: 'In stock',
    image:
      'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=900&q=85',
    description:
      'High-airflow mid-tower ATX chassis with tempered glass side panel and pre-installed ARGB cooling fans.',
    specs: ['Tempered Glass Side Panel', '4 × Pre-Installed ARGB Fans', 'Supports ATX / Micro-ATX / ITX', 'Clean Cable Management Channels'],
  },
  {
    id: 10,
    sku: 'CS-SEC-010',
    name: 'SecureView C200 Camera',
    brand: 'Hikvision',
    category: 'CC Camera',
    price: 4300,
    stock: 'In stock',
    image:
      'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=900&q=85',
    description:
      'Smart indoor/outdoor Wi-Fi security camera featuring crisp HD night vision, motion alerts, and mobile viewing.',
    specs: ['1080p Full HD Sensor', 'Smart IR Night Vision (up to 30m)', 'Two-Way Audio & Motion Alerts', 'Weather-Resistant IP66 Body'],
  },
  {
    id: 11,
    sku: 'CS-PRT-011',
    name: 'LaserPrint M120 Printer',
    brand: 'HP',
    category: 'Printer',
    price: 18400,
    stock: 'In stock',
    image:
      'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=900&q=85',
    description:
      'Compact monochrome laser printer designed for fast, sharp document output in home offices and small businesses.',
    specs: ['Up to 22 ppm Print Speed', 'Sharp 600 × 600 dpi Output', 'Compact Desk-Friendly Footprint', 'USB & Wireless Direct'],
  },
  {
    id: 12,
    sku: 'CS-INK-012',
    name: 'PrintMax Ink Cartridge',
    brand: 'Canon',
    category: 'Cartridge & Toner',
    price: 1650,
    stock: 'In stock',
    image:
      'https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=900&q=85',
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
    stock: 'In stock',
    image:
      'https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=900&q=85',
    description:
      'Precision-formulated black laser toner cartridge producing crisp office documents page after page.',
    specs: ['Approx. 1,600 Page Yield', 'Crisp Laser Text Clarity', 'Leak-Free Sealed Cartridge', 'Compatible with Popular LaserJets'],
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

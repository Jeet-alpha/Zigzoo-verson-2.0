// ============================================================================
//  ★ ZIGZOO CENTRAL PRODUCT DATABASE ★
// ============================================================================
const ZIGZOO_STORE = {
  hero: {
    title: "Iphonee Duo",
    price: 349999,
    img: "image-1.png",
    category: "FLAGSHIP // MOBILES",
    rating: "★ 5.0",
    desc: "Dual-display foldable OLED flagship with aerospace titanium hinge & pro studio camera array."
  },

  topDeals: [
    {
      discount: "-29% OFF",
      rating: "★ 4.6",
      title: "Sony WH-1000XM5 ANC Headphones",
      desc: "Industry-leading noise cancellation with 8 mics, 30-hr battery & LDAC Hi-Res wireless audio.",
      price: 24999,
      oldPrice: 34990,
      bg: "#FFFFFF",
      img: "https://rukminim2.flixcart.com/image/1551/1551/xif0q/headphone/v/d/g/-original-imahgr295uvptwq7.jpeg?q=90"
    },
    {
      discount: "-15% OFF",
      rating: "★ 4.6",
      title: "Canon EOS 200D II DSLR Camera (18-55mm)",
      desc: "24.1MP APS-C CMOS sensor, Dual Pixel CMOS AF, 4K video recording & vari-angle touchscreen LCD.",
      price: 58990,
      oldPrice: 69395,
      bg: "#FFFFFF",
      img: "https://rukminim2.flixcart.com/image/312/312/xif0q/dslr-camera/n/p/t/eos-r50-24-2-r50-canon-enriched-transparent-original-imagngc7syac8pfd.png?q=70"
    },
    {
      discount: "-46% OFF",
      rating: "★ 4.4",
      title: "Ambrane MagSafe 10,000mAh Power Bank",
      desc: "15W Qi wireless magnetic snap + 22.5W wired PD fast charging with foldable metal stand.",
      price: 1899,
      oldPrice: 3499,
      bg: "#FFFFFF",
      img: "https://rukminim2.flixcart.com/image/612/612/xif0q/power-bank/h/y/f/-enriched-transparent-original-imah439zhgxtxqh7.png?q=70"
    },
    {
      discount: "-55% OFF",
      rating: "★ 4.4",
      title: "Wipro Garnet 6W LED Table Lamp",
      desc: "3-grade touch dimming, warm-to-cool CCT modes & flexible gooseneck for eye-strain-free study.",
      price: 899,
      oldPrice: 1999,
      bg: "#FFFFFF",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQo-D1hZWHvtu6j1_M3gH3B40JGzwsfrVuP_FyTOeCJGQ&s=10"
    },
    {
      discount: "-50% OFF",
      rating: "★ 4.4",
      title: "Vincent Chase Polarized Wayfarers",
      desc: "Handcrafted Italian acetate frame with 100% UV400 polarized glare-free lenses by Lenskart.",
      price: 999,
      oldPrice: 1999,
      bg: "#FFFFFF",
      img: "https://rukminim2.flixcart.com/image/612/612/xif0q/sunglass/3/o/2/l-148974-vincent-chase-original-imahpefk6jb5vgnu.jpeg?q=70"
    }
  ],

  spotlights: {
    tall: {
      badge: "COFFEE & BREW",
      location: "CHIKMAGALUR, KA",
      title: "Blue Tokai Attikan Estate & Pour-Over Kit",
      desc: "100% Arabica medium-dark roasted specialty beans paired with a ceramic V60 dripper for rich cafe brews.",
      pricePrefix: "From ",
      price: 540,
      img: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71EBnz+t4YL._AC_UL640_FMwebp_QL65_.jpg",
      btnText: "ADD TO BAG →"
    },
    rightTop: {
      badge: "WORKSPACE EDIT",
      title: "Dyazo Plus 2-in-1 Laptop & Mobile Stand",
      desc: "Dual cooling fan ventilated silent carbon steel laptop stand with adjustable height.",
      price: 1499,
      img: "https://rukminim2.flixcart.com/image/1551/1551/xif0q/laptop-stand/g/v/a/1180-dz9696-dyazo-original-imahpzd3m3jwenge.jpeg?q=90",
      btnText: "+ ADD TO BAG"
    },
    rightBottom: {
      badge: "SKINCARE",
      title: "Minimalist SPF 50 PA++++ Niacinamide Sunscreen",
      desc: "Photostable multi-vitamin lightweight sunscreen with zero white cast for daily Indian sun protection.",
      price: 399,
      img: "https://rukminim2.flixcart.com/image/1551/1551/xif0q/sunscreen/f/k/x/50-lightweight-niacinamide-broad-spectrum-suncream-no-white-cast-original-imahzn67guwpffvh.jpeg?q=90",
      btnText: "+ ADD TO BAG"
    }
  },

  winterSale: {
    bundleTitle: "Amazon & Flipkart Winter Comfort Hamper (4 Items)",
    bundlePrice: 1899,
    items: [
      { emoji: "🧣", title: "Monte Carlo Pure Merino Wool Muffler", sub: "Soft breathable Himalayan wool winter weave", price: 799 },
      { emoji: "🫖", title: "Vahdam Darjeeling Autumnal Black Tea", sub: "200g loose-leaf vacuum-sealed fresh caddy", price: 549 },
      { emoji: "🕯️", title: "Miniso Cedarwood & Vanilla Soy Candle", sub: "35-hour clean burn in frosted amber glass", price: 399 },
      { emoji: "🧦", title: "Jockey Thermal Merino Crew Socks", sub: "Cushioned terry-lined winter warmth (Pack of 2)", price: 379 }
    ]
  },

  gamersZone: [
    {
      category: "GRAPHICS CARDS",
      title: "NVIDIA GeForce RTX 5090 32GB GDDR7",
      desc: "Blackwell architecture, 32GB GDDR7 memory, 512-bit interface & DLSS Multi Frame Generation.",
      price: 1026999,
      img: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71-gK950-SL._AC_UY436_FMwebp_QL65_.jpg"
    },
    {
      category: "PERIPHERALS",
      title: "Logitech G502 HERO High-Performance Gaming Mouse",
      desc: "HERO 25K optical sensor, 11 programmable buttons, adjustable weights & LIGHTSYNC RGB.",
      price: 4495,
      img: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51JE6p4PpSL._AC_UY436_FMwebp_QL65_.jpg"
    },
    {
      category: "AUDIO",
      title: "HyperX Cloud II Wired Gaming Headset",
      desc: "7.1 virtual surround sound, memory foam ear cushions & detachable noise-cancelling mic.",
      price: 6990,
      img: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51CQq94oyjL._AC_UY436_FMwebp_QL65_.jpg"
    },
    {
      category: "KEYBOARDS",
      title: "EvoFox Ronin X75 Tri-Mode Wireless Mechanical Keyboard",
      desc: "Gasket mount, 5-layer sound dampening, hot-swappable GTMX yellow linear switches & RGB.",
      price: 4599,
      img: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61dNKlTGxuL._AC_UY436_FMwebp_QL65_.jpg"
    },
    {
      category: "CONSOLES",
      title: "SONY PS5 Console (Disc Edition)",
      desc: "Ultra-high-speed SSD, ray tracing, 4K-TV gaming & DualSense haptic wireless controller.",
      price: 69990,
      img: "https://rukminim2.flixcart.com/image/612/612/xif0q/gamingconsole/q/m/b/-original-imahpdv6z68vydnx.jpeg?q=70"
    },
    {
      category: "FURNITURE",
      title: "Green Soul Monster Ultimate Series T Gaming Chair",
      desc: "Ergonomic 4D armrests, breathable spandex fabric, lumbar pillow & 180° recline.",
      price: 19990,
      img: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71J6YzvwxbL._AC_UL640_FMwebp_QL65_.jpg"
    }
  ],

  bookshelf: [
    {
      genre: "BEHAVIORAL SCIENCE",
      specs: "320 PAGES // PAPERBACK",
      author: "JAMES CLEAR",
      title: "Atomic Habits",
      synopsis: "Tiny changes, remarkable results—a practical framework for building good habits and breaking bad ones.",
      quote: "“You do not rise to the level of your goals. You fall to the level of your systems.”",
      price: 499,
      cover: "https://rukminim2.flixcart.com/image/612/612/xif0q/book/m/a/k/atomic-habits-original-imahghgc2ycfec9a.jpeg?q=70"
    },
    {
      genre: "PURPOSE & LONGEVITY",
      specs: "320 PAGES // PAPERBACK",
      author: "HECTOR GARCIA & FRANCESC MIRALLES",
      title: "Ikigai: The Japanese Secret to a Long and Happy Life",
      synopsis: "Discover how finding your purpose, staying active, and nurturing community lead to longevity and joy.",
      quote: "“Only staying active will make you want to live a hundred years.”",
      price: 350,
      cover: "https://rukminim2.flixcart.com/image/612/612/xif0q/book/j/y/b/ikigai-original-imagwfmjuge5zw3m.jpeg?q=70"
    },
    {
      genre: "PERSONAL FINANCE",
      specs: "336 PAGES // PAPERBACK",
      author: "ROBERT T. KIYOSAKI",
      title: "Rich Dad Poor Dad",
      synopsis: "What the rich teach their kids about money that the poor and middle class do not—a primer on assets and financial literacy.",
      quote: "“The poor and the middle class work for money. The rich have money work for them.”",
      price: 399,
      cover: "https://rukminim2.flixcart.com/image/612/612/xif0q/book/r/p/x/rich-dad-poor-dad-enriched-transparent-original-imahksm7y2stjd4h.png?q=70"
    },
    {
      genre: "LEADERSHIP & EFFECTIVENESS",
      specs: "432 PAGES // PAPERBACK",
      author: "STEPHEN R. COVEY",
      title: "The 7 Habits of Highly Effective People",
      synopsis: "A principle-centered framework for personal integrity, proactive thinking, and meaningful collaboration.",
      quote: "“Begin with the end in mind.”",
      price: 450,
      cover: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81qgEPE6k1L._AC_UY436_FMwebp_QL65_.jpg"
    },
    {
      genre: "SELF-DISCOVERY",
      specs: "208 PAGES // PAPERBACK",
      author: "PAULO COELHO",
      title: "The Alchemist",
      synopsis: "A fable about following your dreams, listening to your heart, and recognizing opportunity along your journey.",
      quote: "“And, when you want something, all the universe conspires in helping you to achieve it.”",
      price: 325,
      cover: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/617lxveUjYL._AC_UY436_FMwebp_QL65_.jpg"
    },
    {
      genre: "MINDSET & WEALTH",
      specs: "256 PAGES // PAPERBACK",
      author: "MORGAN HOUSEL",
      title: "The Psychology of Money",
      synopsis: "Timeless lessons on wealth, greed, and happiness—exploring how human behavior shapes financial success.",
      quote: "“Doing well with money has a little to do with how smart you are and a lot to do with how you behave.”",
      price: 399,
      cover: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71XEsXS5RlL._AC_UY436_FMwebp_QL65_.jpg"
    }
  ],

  categories: {
    Electronics: {
      title: "AUDIO & ANALOG TECH",
      desc: "Bestselling wireless ANC headphones, DSLR cameras & mechanical keyboards from Amazon & Flipkart.",
      items: [
        {
          badge: "AUDIO",
          title: "Sony WH-1000XM5 ANC Headphones",
          desc: "30-hour battery, 8-mic crystal call quality & Auto NC Optimizer.",
          price: 24999,
          img: "https://rukminim2.flixcart.com/image/612/612/xif0q/headphone/v/d/g/-original-imahgr295uvptwq7.jpeg?q=70"
        },
        {
          badge: "DSLR",
          title: "Canon EOS 200D II DSLR Camera (18-55mm)",
          desc: "24.1MP APS-C CMOS sensor, Dual Pixel CMOS AF, 4K video recording & vari-angle LCD.",
          price: 58990,
          img: "https://rukminim2.flixcart.com/image/312/312/xif0q/dslr-camera/n/p/t/eos-r50-24-2-r50-canon-enriched-transparent-original-imagngc7syac8pfd.png?q=70"
        },
        {
          badge: "KEYBOARDS",
          title: "EvoFox Ronin X75 Tri-Mode Wireless Mechanical Keyboard",
          desc: "Gasket mount, 5-layer sound dampening, hot-swappable GTMX yellow linear switches.",
          price: 4599,
          img: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61dNKlTGxuL._AC_UY436_FMwebp_QL65_.jpg"
        }
      ]
    },
    Mobiles: {
      title: "FLAGSHIPS & MAGSAFE GEAR",
      desc: "Top-rated smartphones, magnetic power packs, and ultra-thin aramid cases.",
      items: [
        {
          badge: "FOLDABLE",
          title: "Iphonee Duo",
          desc: "Dual-display foldable OLED flagship with aerospace titanium hinge & pro studio camera array.",
          price: 349999,
          img: "image-1.png"
        },
        {
          badge: "FLAGSHIP",
          title: "Apple iPhone 16 Pro Max (256 GB)",
          desc: "6.9-inch Super Retina XDR display, A18 Pro chip & Camera Control.",
          price: 134900,
          img: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/f/r/h/-resized-original-imahft6chdhxfwhj.jpeg?q=70"
        },
        {
          badge: "NEW LAUNCH",
          title: "vivo X500 Pro Max",
          desc: "Dimensity 9600 Pro (2nm), 6.85\" 2K 144Hz LTPO AMOLED, 200MP ZEISS APO periscope camera & 7800mAh.",
          price: 164999,
          img: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/q/4/t/-original-imahtghyaxygaznz.jpeg?q=70"
        }
      ]
    },
    Laptops: {
      title: "LAPTOPS & WORKSTATIONS",
      desc: "Apple Silicon ultrabooks and Thunderbolt hubs ready for same-day dispatch.",
      items: [
        {
          badge: "MACBOOK",
          title: "Apple MacBook Air M3 (13-inch, 16GB/256GB)",
          desc: "Liquid Retina display, 18-hour battery life & fanless aluminum body.",
          price: 104990,
          img: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/MacBook_Air_13-inch_%28M3%29.jpg/600px-MacBook_Air_13-inch_%28M3%29.jpg"
        },
        {
          badge: "WINDOWS",
          title: "ASUS Zenbook 14 OLED (Core Ultra 7)",
          desc: "1.2kg ultra-light 120Hz 3K OLED touchscreen creator laptop.",
          price: 96990,
          img: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/ASUS_ZenBook_14.jpg/600px-ASUS_ZenBook_14.jpg"
        },
        {
          badge: "HUB",
          title: "Anker 555 8-in-1 USB-C Hub",
          desc: "4K 60Hz HDMI, 100W PD pass-through, 1Gbps Ethernet & SD card slots.",
          price: 4299,
          img: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/USB-C_Multiport_Adapter.jpg/600px-USB-C_Multiport_Adapter.jpg"
        }
      ]
    },
    Utilities: {
      title: "LIGHTING, BREW & DAILY UTILITIES",
      desc: "Eye-care LED study lamps, specialty Chikmagalur pour-over kits, and cooling laptop risers.",
      items: [
        {
          badge: "LIGHTING",
          title: "Wipro Garnet 6W LED Table Lamp",
          desc: "3-grade touch dimming with warm, neutral & cool white modes.",
          price: 899,
          img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQo-D1hZWHvtu6j1_M3gH3B40JGzwsfrVuP_FyTOeCJGQ&s=10"
        },
        {
          badge: "COFFEE",
          title: "Blue Tokai Attikan Estate Pour-Over Kit",
          desc: "Medium-dark roasted 100% Arabica beans with ceramic dripper.",
          price: 540,
          img: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71EBnz+t4YL._AC_UL640_FMwebp_QL65_.jpg"
        },
        {
          badge: "WORKSPACE",
          title: "Dyazo Plus 2-in-1 Laptop & Mobile Stand",
          desc: "Dual cooling fan ventilated silent carbon steel laptop stand.",
          price: 1499,
          img: "https://rukminim2.flixcart.com/image/1551/1551/xif0q/laptop-stand/g/v/a/1180-dz9696-dyazo-original-imahpzd3m3jwenge.jpeg?q=90"
        }
      ]
    },
    Fashion: {
      title: "EVERYDAY CARRY & APPAREL",
      desc: "Polarized acetate eyewear, pure merino winter mufflers, and thermal crew socks.",
      items: [
        {
          badge: "EYEWEAR",
          title: "Vincent Chase Polarized Wayfarers",
          desc: "100% UV400 polarized lenses in lightweight Italian acetate.",
          price: 999,
          img: "https://rukminim2.flixcart.com/image/612/612/xif0q/sunglass/3/o/2/l-148974-vincent-chase-original-imahpefk6jb5vgnu.jpeg?q=70"
        },
        {
          badge: "WINTER",
          title: "Monte Carlo Pure Merino Wool Muffler",
          desc: "Classic woven Himalayan wool scarf for crisp winter mornings.",
          price: 799,
          img: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Wool_scarf_folded.jpg/600px-Wool_scarf_folded.jpg"
        },
        {
          badge: "ESSENTIAL",
          title: "Jockey Thermal Merino Crew Socks (2-Pack)",
          desc: "Stay-dry brushed cotton-wool blend with reinforced heel.",
          price: 379,
          img: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Wool_socks.jpg/600px-Wool_socks.jpg"
        }
      ]
    },
    Beauty: {
      title: "DERMATOLOGIST-TESTED CARE",
      desc: "Bestselling Minimalist sunscreens, bamboo oral care kits, and gentle botanical cleansers.",
      items: [
        {
          badge: "SUNSCREEN",
          title: "Minimalist SPF 50 PA++++ Sunscreen",
          desc: "Multi-vitamin lightweight daily sunscreen with zero white cast.",
          price: 399,
          img: "https://rukminim2.flixcart.com/image/1551/1551/xif0q/sunscreen/f/k/x/50-lightweight-niacinamide-broad-spectrum-suncream-no-white-cast-original-imahzn67guwpffvh.jpeg?q=90"
        },
        {
          badge: "ORAL CARE",
          title: "Rusabl Organic Bamboo Toothbrush Kit",
          desc: "Charcoal-infused soft bristles with copper tongue cleaner.",
          price: 349,
          img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Bamboo_toothbrushes.jpg/600px-Bamboo_toothbrushes.jpg"
        },
        {
          badge: "CLEANSER",
          title: "Cetaphil Gentle Skin Cleanser (250ml)",
          desc: "Soap-free hydrating face wash for dry to normal sensitive skin.",
          price: 575,
          img: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Facial_cleanser_pump_bottle.jpg/600px-Facial_cleanser_pump_bottle.jpg"
        }
      ]
    },
    Books: {
      title: "THE READING ROOM ARCHIVE",
      desc: "Amazon & Flipkart top-rated books on habits, wealth, and personal mastery.",
      items: [
        {
          badge: "HABITS",
          title: "Atomic Habits — James Clear",
          desc: "An easy & proven way to build good habits and break bad ones.",
          price: 499,
          img: "https://rukminim2.flixcart.com/image/612/612/xif0q/book/m/a/k/atomic-habits-original-imahghgc2ycfec9a.jpeg?q=70"
        },
        {
          badge: "LONGEVITY",
          title: "Ikigai: The Japanese Secret to a Long and Happy Life",
          desc: "Discover how finding your purpose leads to longevity and joy.",
          price: 350,
          img: "https://rukminim2.flixcart.com/image/612/612/xif0q/book/j/y/b/ikigai-original-imagwfmjuge5zw3m.jpeg?q=70"
        },
        {
          badge: "FINANCE",
          title: "The Psychology of Money — Morgan Housel",
          desc: "Timeless lessons on wealth, greed, and happiness.",
          price: 399,
          img: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71XEsXS5RlL._AC_UY436_FMwebp_QL65_.jpg"
        }
      ]
    },
    Furniture: {
      title: "STUDIO SEATING & GAMING CHAIRS",
      desc: "Ergonomic gaming chairs, IKEA birch stools, and modular storage cubes.",
      items: [
        {
          badge: "GAMING",
          title: "Green Soul Monster Ultimate Series T Gaming Chair",
          desc: "Ergonomic 4D armrests, breathable spandex fabric & 180° recline.",
          price: 19990,
          img: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71J6YzvwxbL._AC_UL640_FMwebp_QL65_.jpg"
        },
        {
          badge: "SEATING",
          title: "IKEA KYRRE Birch Plywood Stool",
          desc: "Stackable 3-legged Scandinavian bent-birch stool.",
          price: 1490,
          img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Wooden_three-legged_stool.jpg/600px-Wooden_three-legged_stool.jpg"
        },
        {
          badge: "STORAGE",
          title: "Solimo Engineered Wood Cube Shelf",
          desc: "Modular 3-tier open bookcase & vinyl record organizer.",
          price: 2499,
          img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Wooden_bookshelf_cube.jpg/600px-Wooden_bookshelf_cube.jpg"
        }
      ]
    }
  }
};

// ============================================================================
//  ESSENTIAL STORE: one section per card on the home page.
//  SAMPLE products and prices - replace them with your real stock.
//  To use a photo, change  img: emojiArt("...")  to  img: "your-photo.jpg"
// ============================================================================
function emojiArt(emoji) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text x="50" y="54" font-size="62" text-anchor="middle" dominant-baseline="middle">${emoji}</text></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

const ESSENTIAL_SECTIONS = {
  "Pantry": {
    title: "CHIKMAGALUR ROAST & NUTS",
    desc: "Single-estate medium roast Arabica and slow-roasted salted almonds.",
    items: [
      { badge: "COFFEE", title: "Chikmagalur Arabica Whole Beans (250g)", desc: "Single-estate medium roast, packed whole.", price: 449, img: emojiArt("☕") },
      { badge: "COFFEE", title: "Chikmagalur Filter Grind (250g)", desc: "Medium-fine grind for South Indian filters and pour-overs.", price: 429, img: emojiArt("🫘") },
      { badge: "NUTS", title: "Slow-Roasted Salted Almonds (200g)", desc: "Dry roasted with a light pinch of sea salt.", price: 349, img: emojiArt("🌰") }
    ]
  },
  "Care": {
    title: "GENTLE CLEAN & BAMBOO KIT",
    desc: "Charcoal bamboo brushes, copper tongue cleaner and organic body wash.",
    items: [
      { badge: "ORAL CARE", title: "Charcoal Bamboo Toothbrushes (Pack of 4)", desc: "Soft charcoal-infused bristles with bamboo handles.", price: 299, img: emojiArt("🪥") },
      { badge: "ORAL CARE", title: "Copper Tongue Cleaner (Set of 2)", desc: "Smooth rounded edges, easy to rinse.", price: 199, img: emojiArt("👅") },
      { badge: "BATH", title: "Organic Body Wash (250ml)", desc: "Mild plant-based wash for daily use.", price: 379, img: emojiArt("🧴") }
    ]
  },
  "Study & Work": {
    title: "120GSM DOTTED SKETCHBOOKS",
    desc: "Lay-flat thread-bound notebooks with fountain-pen friendly paper.",
    items: [
      { badge: "NOTEBOOK", title: "Dotted Sketchbook A5 (120GSM)", desc: "Thread-bound, opens flat, 160 pages.", price: 399, img: emojiArt("📓") },
      { badge: "NOTEBOOK", title: "Dotted Sketchbook A4 (120GSM)", desc: "Larger format for layouts and diagrams.", price: 599, img: emojiArt("📔") },
      { badge: "STATIONERY", title: "Fineliner Pen Set (6 Pens)", desc: "Black fineliners in assorted tip widths.", price: 249, img: emojiArt("🖊️") }
    ]
  },
  "Healthy Bites": {
    title: "ROASTED MAKHANA & 70% CACAO",
    desc: "Peri-peri popped lotus seeds and Idukki single-origin dark chocolate.",
    items: [
      { badge: "MAKHANA", title: "Peri-Peri Roasted Makhana (100g)", desc: "Crunchy popped lotus seeds with a peri-peri kick.", price: 199, img: emojiArt("🌶️") },
      { badge: "MAKHANA", title: "Sea Salt Roasted Makhana (100g)", desc: "Lightly salted popped lotus seeds.", price: 179, img: emojiArt("🧂") },
      { badge: "CHOCOLATE", title: "Idukki 70% Dark Chocolate Bar", desc: "Single-origin cacao from Kerala.", price: 249, img: emojiArt("🍫") }
    ]
  }
};

Object.assign(ZIGZOO_STORE.categories, ESSENTIAL_SECTIONS);

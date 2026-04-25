export const products = [
  // Fashion - Women
  {
    id: "1",
    title: "Vintage Denim Jacket",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800",
    category: "fashion" as const,
    creator: "Luna Style Co.",
    creatorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
    description: "Oversized vintage-inspired denim jacket with distressed details. Perfect for layering.",
    likes: 234,
    customizable: true,
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800",
      "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=800"
    ]
  },
  {
    id: "2",
    title: "Cottagecore Linen Dress",
    price: 124.00,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
    category: "fashion" as const,
    creator: "Meadow & Moon",
    creatorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
    description: "Handmade linen dress with delicate embroidery. Sustainable and timeless.",
    likes: 567,
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800"
    ]
  },
  {
    id: "3",
    title: "Minimalist Hoodie",
    price: 65.00,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800",
    category: "fashion" as const,
    creator: "Urban Essentials",
    creatorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
    description: "Premium cotton hoodie in neutral tones. Gender-neutral design.",
    likes: 892,
    customizable: true,
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800"
    ]
  },
  {
    id: "4",
    title: "Streetwear Cargo Pants",
    price: 78.50,
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800",
    category: "fashion" as const,
    creator: "Nova Street",
    creatorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
    description: "Y2K inspired cargo pants with multiple pockets. Comfortable fit.",
    likes: 445,
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800"
    ]
  },
  {
    id: "5",
    title: "Silk Slip Dress",
    price: 156.00,
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800",
    category: "fashion" as const,
    creator: "Ethereal Threads",
    creatorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100",
    description: "Luxurious silk slip dress in champagne. Perfect for special occasions.",
    likes: 1023,
    images: [
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800"
    ]
  },

  // Fashion - Men
  {
    id: "6",
    title: "Oversized Graphic Tee",
    price: 42.00,
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800",
    category: "fashion" as const,
    creator: "Rebel Graphics",
    creatorAvatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100",
    description: "Hand-printed graphic tee with unique artwork. Limited edition.",
    likes: 678,
    customizable: true,
    images: [
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800"
    ]
  },
  {
    id: "7",
    title: "Vintage Leather Jacket",
    price: 245.00,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800",
    category: "fashion" as const,
    creator: "Heritage Leather",
    creatorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
    description: "Genuine leather jacket with vintage finish. Timeless classic.",
    likes: 1245,
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800"
    ]
  },

  // Accessories
  {
    id: "8",
    title: "Handwoven Tote Bag",
    price: 54.00,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800",
    category: "craft" as const,
    creator: "Woven Stories",
    creatorAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100",
    description: "Eco-friendly handwoven tote bag. Made from sustainable materials.",
    likes: 445,
    images: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800"
    ]
  },
  {
    id: "9",
    title: "Beaded Statement Necklace",
    price: 38.00,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800",
    category: "craft" as const,
    creator: "Artisan Jewels",
    creatorAvatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100",
    description: "Handcrafted beaded necklace with colorful gemstones.",
    likes: 234,
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800"
    ]
  },

  // Art
  {
    id: "10",
    title: "Abstract Acrylic Painting",
    price: 320.00,
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800",
    category: "art" as const,
    creator: "Kai Martinez",
    creatorAvatar: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=100",
    description: "Original abstract painting on canvas. Vibrant colors and textures.",
    likes: 567,
    images: [
      "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800"
    ]
  },
  {
    id: "11",
    title: "Minimalist Line Art Print",
    price: 45.00,
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=800",
    category: "art" as const,
    creator: "Studio Minimal",
    creatorAvatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100",
    description: "Limited edition art print. Museum-quality paper.",
    likes: 892,
    images: [
      "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=800"
    ]
  },
  {
    id: "12",
    title: "Botanical Watercolor Set",
    price: 180.00,
    image: "https://images.unsplash.com/photo-1579762593869-2a9f025be6c4?w=800",
    category: "art" as const,
    creator: "Flora & Fauna Art",
    creatorAvatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100",
    description: "Set of 3 original botanical watercolor paintings.",
    likes: 445,
    images: [
      "https://images.unsplash.com/photo-1579762593869-2a9f025be6c4?w=800"
    ]
  },

  // Crochet
  {
    id: "13",
    title: "Crochet Bucket Hat",
    price: 35.00,
    image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=800",
    category: "craft" as const,
    creator: "Cozy Hooks",
    creatorAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100",
    description: "Handmade crochet bucket hat. Available in multiple colors.",
    likes: 678,
    customizable: true,
    images: [
      "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=800"
    ]
  },
  {
    id: "14",
    title: "Crochet Tote Bag",
    price: 48.00,
    image: "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=800",
    category: "craft" as const,
    creator: "Yarn Dreams",
    creatorAvatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100",
    description: "Vintage-style crochet tote bag with wooden handles.",
    likes: 523,
    images: [
      "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=800"
    ]
  },

  // DIY Crafts
  {
    id: "15",
    title: "Macrame Wall Hanging",
    price: 72.00,
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800",
    category: "craft" as const,
    creator: "Boho Home",
    creatorAvatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100",
    description: "Handmade macrame wall hanging. Perfect boho decor piece.",
    likes: 789,
    images: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800"
    ]
  },
  {
    id: "16",
    title: "Ceramic Planter Set",
    price: 62.00,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800",
    category: "craft" as const,
    creator: "Clay & Earth",
    creatorAvatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=100",
    description: "Set of 3 handmade ceramic planters with drainage holes.",
    likes: 445,
    images: [
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800"
    ]
  },
  {
    id: "17",
    title: "Pressed Flower Art",
    price: 28.00,
    image: "https://images.unsplash.com/photo-1518709594023-6eab9bab7b23?w=800",
    category: "craft" as const,
    creator: "Petal Press Co.",
    creatorAvatar: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=100",
    description: "Framed pressed flower art. Each piece is unique.",
    likes: 334,
    images: [
      "https://images.unsplash.com/photo-1518709594023-6eab9bab7b23?w=800"
    ]
  },
  {
    id: "18",
    title: "Handmade Candle Set",
    price: 42.00,
    image: "https://images.unsplash.com/photo-1602874801006-52e93f034e1a?w=800",
    category: "craft" as const,
    creator: "Wax & Wick",
    creatorAvatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100",
    description: "Soy candles with essential oils. Set of 3 scents.",
    likes: 556,
    images: [
      "https://images.unsplash.com/photo-1602874801006-52e93f034e1a?w=800"
    ]
  },

  // More Fashion
  {
    id: "19",
    title: "Y2K Butterfly Top",
    price: 38.00,
    image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800",
    category: "fashion" as const,
    creator: "Retro Vibes",
    creatorAvatar: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=100",
    description: "Nostalgic Y2K inspired butterfly print crop top.",
    likes: 923,
    images: [
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800"
    ]
  },
  {
    id: "20",
    title: "Knit Sweater Vest",
    price: 58.00,
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800",
    category: "fashion" as const,
    creator: "Knit Together",
    creatorAvatar: "https://images.unsplash.com/photo-1528892952291-009c663ce843?w=100",
    description: "Handknit sweater vest in a vintage pattern. Gender-neutral.",
    likes: 667,
    images: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800"
    ]
  }
];

export const reels = [
  {
    id: "r1",
    creator: "Luna Style Co.",
    creatorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
    thumbnail: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
    likes: 12500,
    comments: 234,
    title: "Spring outfit inspo 🌸",
    productId: "1"
  },
  {
    id: "r2",
    creator: "Kai Martinez",
    creatorAvatar: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=100",
    thumbnail: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600",
    likes: 8900,
    comments: 156,
    title: "Creating abstract art 🎨",
    productId: "10"
  },
  {
    id: "r3",
    creator: "Cozy Hooks",
    creatorAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100",
    thumbnail: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600",
    likes: 15600,
    comments: 445,
    title: "Crochet bucket hat tutorial 🧶",
    productId: "13"
  },
  {
    id: "r4",
    creator: "Urban Essentials",
    creatorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
    thumbnail: "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=600",
    likes: 20100,
    comments: 567,
    title: "Streetwear styling tips 👟",
    productId: "3"
  },
  {
    id: "r5",
    creator: "Boho Home",
    creatorAvatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100",
    thumbnail: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600",
    likes: 9800,
    comments: 234,
    title: "DIY macrame wall hanging ✨",
    productId: "15"
  },
  {
    id: "r6",
    creator: "Meadow & Moon",
    creatorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
    thumbnail: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600",
    likes: 18200,
    comments: 678,
    title: "Cottagecore aesthetic 🌿",
    productId: "2"
  }
];

// Ambalavanan Rudhraksha — Product Data
// Reusable product dataset.
// Replace with backend API later.

const PRODUCTS = [
  {
    id: 1,
    name: "5 Mukhi Rudraksha Mala",
    category: "Rudraksha",
    image: "public/assets/images/rudraksha-mala-brown.webp",
    price: 1499,
    discountPrice: 1199,
    rating: 4.6,
    reviewCount: 128,
    badge: "Bestseller",
    stock: 24,
    sku: "RUD-5M-001",
    shortDescription:
      "108-bead mala of natural 5 Mukhi Rudraksha, traditionally worn for daily prayer.",
    description:
      "A classic 108+1 bead Rudraksha mala, hand-strung on cotton thread. Commonly used for japa and everyday wear.",
    specifications: {
      Mukhi: "5 Faced",
      Origin: "Nepal",
      "Bead Size": "6-7mm",
      Certification: "Lab Tested",
      Energization: "Traditionally energized before dispatch",
    },
  },

  {
    id: 2,
    name: "7 Mukhi Rudraksha Mala",
    category: "Rudraksha",
    image: "public/assets/images/rudraksha-mala-dark.jpg",
    price: 2499,
    discountPrice: 2099,
    rating: 4.8,
    reviewCount: 76,
    badge: "New",
    stock: 10,
    sku: "RUD-7M-002",
    shortDescription:
      "108-bead 7 Mukhi Rudraksha mala, hand-strung on cotton thread.",
    description:
      "A full 108+1 bead 7 Mukhi Rudraksha mala, sourced and certified for authenticity, suited for daily japa.",
    specifications: {
      Mukhi: "7 Faced",
      Origin: "Nepal",
      "Bead Size": "8-9mm",
      Certification: "Lab Tested",
      Energization: "Traditionally energized before dispatch",
    },
  },

  {
    id: 3,
    name: "Original Rudraksha Bracelet",
    category: "Rudraksha",
    image: "public/assets/images/rudraksha-mala-black.webp",
    price: 899,
    discountPrice: 699,
    rating: 4.4,
    reviewCount: 203,
    badge: "Sale",
    stock: 40,
    sku: "RUD-BR-003",
    shortDescription:
      "Elastic-strung Rudraksha bracelet for daily wear.",
    description:
      "Comfortable everyday bracelet made from small natural Rudraksha beads on a flexible cord.",
    specifications: {
      Mukhi: "5 Faced",
      Origin: "Indonesia",
      "Bead Size": "8mm",
      Certification: "Standard Grade",
      Energization: "On request",
    },
  },

  {
    id: 4,
    name: "Traditional Pooja Sangu",
    category: "Sangu",
    image: "public/assets/images/sangu.jpg",
    price: 1299,
    discountPrice: 1099,
    rating: 4.7,
    reviewCount: 54,
    badge: "Bestseller",
    stock: 15,
    sku: "SAN-PJ-004",
    shortDescription:
      "Natural conch shell for daily pooja rituals and blowing.",
    description:
      "A traditional conch used for daily worship, aarti and ceremonial blowing.",
    specifications: {
      Type: "Traditional Pooja Sangu",
      Size: "4-5 inch",
      Material: "Natural Shell",
      Origin: "South Indian Coast",
      Usage: "Pooja, Aarti",
    },
  },

  {
    id: 5,
    name: "Dakshinavarti Sangu",
    category: "Sangu",
    image: "public/assets/images/sangu.jpg",
    price: 4999,
    discountPrice: 4499,
    rating: 4.9,
    reviewCount: 31,
    badge: "Premium",
    stock: 6,
    sku: "SAN-DV-005",
    shortDescription:
      "Rare right-whorled conch, traditionally kept at home altars.",
    description:
      "A rare Dakshinavarti-style conch shell, kept at home altars and traditionally associated with prosperity rituals.",
    specifications: {
      Type: "Dakshinavarti",
      Size: "5-6 inch",
      Material: "Natural Shell",
      Origin: "Coastal India",
      Usage: "Home Altar, Rituals",
    },
  },

  {
    id: 6,
    name: "Sangu Natham",
    category: "Sangu",
    image: "public/assets/images/thiruneeru.jpg",
    price: 349,
    discountPrice: 299,
    rating: 4.3,
    reviewCount: 88,
    badge: "",
    stock: 60,
    sku: "SAN-NT-006",
    shortDescription:
      "Fine conch-shell powder used in traditional preparations.",
    description:
      "Finely ground natural conch shell powder (Sangu Natham), packaged for traditional devotional use.",
    specifications: {
      Type: "Powder",
      Size: "50g Pack",
      Material: "Conch Shell",
      Origin: "South India",
      Usage: "Traditional Preparations",
    },
  },

  {
    id: 7,
    name: "Premium Thiruneeru",
    category: "Thiruneeru",
    image: "public/assets/images/thiruneeru.jpg",
    price: 199,
    discountPrice: 149,
    rating: 4.5,
    reviewCount: 142,
    badge: "Bestseller",
    stock: 100,
    sku: "THN-PR-007",
    shortDescription:
      "Pure sacred ash for daily application, temple-prepared.",
    description:
      "Finely sieved sacred ash (Vibhuti), prepared following traditional methods for daily forehead application.",
    specifications: {
      Quantity: "100g",
      Ingredients: "Sacred Ash",
      Packaging: "Resealable Pouch",
      Usage: "Daily Application",
    },
  },

  {
    id: 8,
    name: "Temple Thiruneeru Pack",
    category: "Thiruneeru",
    image: "public/assets/images/thiruneeru.jpg",
    price: 449,
    discountPrice: 399,
    rating: 4.6,
    reviewCount: 39,
    badge: "New",
    stock: 35,
    sku: "THN-TP-008",
    shortDescription:
      "Temple-sourced Thiruneeru pack of 3, for family use.",
    description:
      "A set of three Thiruneeru packs sourced from a South Indian temple, ideal for family altars.",
    specifications: {
      Quantity: "3 x 100g",
      Ingredients: "Sacred Ash",
      Packaging: "Boxed Set",
      Usage: "Family Altar",
    },
  },

  {
    id: 9,
    name: "Rudraksha Mala (Large Bead)",
    category: "Malas",
    image: "public/assets/images/rudraksha-mala-brown.webp",
    price: 1799,
    discountPrice: 1599,
    rating: 4.5,
    reviewCount: 61,
    badge: "",
    stock: 18,
    sku: "MAL-LB-009",
    shortDescription:
      "108-bead large Rudraksha mala for meditation, finished with a tassel.",
    description:
      "Large-bead 108-count mala with a tasselled cap, comfortable for extended meditation and japa sessions.",
    specifications: {
      Mukhi: "5 Faced",
      Origin: "Nepal",
      "Bead Size": "10mm",
      Certification: "Lab Tested",
      Energization: "Traditionally energized before dispatch",
    },
  },

  {
    id: 10,
    name: "Pooja Bell",
    category: "Pooja Products",
    image: "public/assets/images/poojaproduct.jpg",
    price: 599,
    discountPrice: 499,
    rating: 4.7,
    reviewCount: 47,
    badge: "",
    stock: 22,
    sku: "POO-BL-010",
    shortDescription:
      "Brass hand bell for daily aarti.",
    description:
      "Traditional solid brass hand bell with a clear, resonant tone for daily aarti rituals.",
    specifications: {
      Material: "Brass",
      Height: "4 inch",
      Usage: "Aarti, Daily Pooja",
    },
  },

  {
    id: 11,
    name: "Brass Diya",
    category: "Pooja Products",
    image: "public/assets/images/poojaproduct.jpg",
    price: 349,
    discountPrice: 299,
    rating: 4.4,
    reviewCount: 95,
    badge: "Sale",
    stock: 50,
    sku: "POO-DY-011",
    shortDescription:
      "Handcrafted oil lamp for pooja.",
    description:
      "Classic handcrafted oil lamp for daily lighting during pooja and festive occasions.",
    specifications: {
      Material: "Brass",
      Size: "3 inch",
      Usage: "Daily Pooja, Festivals",
    },
  },

  {
    id: 12,
    name: "Prayer Mala (Sandalwood)",
    category: "Malas",
    image: "public/assets/images/sandalwood-mala.jpg",
    price: 999,
    discountPrice: 849,
    rating: 4.6,
    reviewCount: 73,
    badge: "New",
    stock: 28,
    sku: "MAL-SW-012",
    shortDescription:
      "Fragrant sandalwood mala for prayer and meditation.",
    description:
      "108-bead sandalwood mala with a soft natural fragrance, suited for daily prayer and meditation.",
    specifications: {
      Material: "Sandalwood",
      "Bead Size": "7mm",
      Origin: "South India",
      Usage: "Prayer, Meditation",
    },
  },
];


/* =========================================================
   CATEGORIES
========================================================= */

const CATEGORIES = [
  {
    name: "Rudraksha",
    image: "public/assets/images/rudraksha-mala-brown.webp",
  },

  {
    name: "Sangu",
    image: "public/assets/images/sangu.jpg",
  },

  {
    name: "Thiruneeru",
    image: "public/assets/images/thiruneeru.jpg",
  },

  {
    name: "Pooja Products",
    image: "public/assets/images/poojaproduct.jpg",
  },

  {
    name: "Malas",
    image: "public/assets/images/rudraksha-mala-brown.webp",
  },

  {
    name: "Spiritual Accessories",
    image: "public/assets/images/rudraksha-mala-black.webp",
  },
];


/* =========================================================
   TESTIMONIALS
========================================================= */

const TESTIMONIALS = [
  {
    name: "Meena R.",
    location: "Chennai",
    text:
      "The Rudraksha mala feels genuinely authentic and arrived beautifully packed. My daily prayers feel more grounded.",
    rating: 5,
  },

  {
    name: "Karthik S.",
    location: "Coimbatore",
    text:
      "Ordered Thiruneeru for our home altar — the quality is exactly like what we get from our family temple.",
    rating: 5,
  },

  {
    name: "Priya V.",
    location: "Madurai",
    text:
      "Fast delivery and the Sangu was exactly as described. Will be ordering for Navaratri too.",
    rating: 4,
  },
];
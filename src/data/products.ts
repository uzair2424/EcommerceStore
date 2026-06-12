export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  sku: string;
  images: string[];
  description: string;
  shortDescription: string;
  stockQuantity: number;
  brand: string;
  category: string;
  categoryId: number;
  reviews: Review[];
  rating: number;
  ratingCount: number;
  tags: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
  isFeatured?: boolean;
  specifications: Record<string, string>;
}

export interface Review {
  id: number;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  avatar?: string;
  verified: boolean;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  image: string;
  description: string;
  productCount: number;
  icon: string;
}

export const categories: Category[] = [
  {
    id: 1,
    name: "Dog Food",
    slug: "dog-food",
    image: "https://images.pexels.com/photos/13701757/pexels-photo-13701757.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400",
    description: "Premium nutrition for your furry friend",
    productCount: 45,
    icon: "🐕"
  },
  {
    id: 2,
    name: "Cat Food",
    slug: "cat-food",
    image: "https://images.pexels.com/photos/36969864/pexels-photo-36969864.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400",
    description: "Delicious meals for your feline companion",
    productCount: 38,
    icon: "🐈"
  },
  {
    id: 3,
    name: "Toys & Treats",
    slug: "toys-treats",
    image: "https://images.pexels.com/photos/32070608/pexels-photo-32070608.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400",
    description: "Fun toys and tasty treats",
    productCount: 62,
    icon: "🎾"
  },
  {
    id: 4,
    name: "Beds & Blankets",
    slug: "beds-blankets",
    image: "https://images.pexels.com/photos/18414753/pexels-photo-18414753.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400",
    description: "Cozy comfort for sweet dreams",
    productCount: 28,
    icon: "🛏️"
  },
  {
    id: 5,
    name: "Collars & Leashes",
    slug: "collars-leashes",
    image: "https://images.pexels.com/photos/37549605/pexels-photo-37549605.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400",
    description: "Stylish and durable walking gear",
    productCount: 35,
    icon: "🦮"
  },
  {
    id: 6,
    name: "Grooming",
    slug: "grooming",
    image: "https://images.pexels.com/photos/15840816/pexels-photo-15840816.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400",
    description: "Keep your pet looking fabulous",
    productCount: 41,
    icon: "✂️"
  },
  {
    id: 7,
    name: "Health & Wellness",
    slug: "health-wellness",
    image: "https://images.pexels.com/photos/20811929/pexels-photo-20811929.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400",
    description: "Supplements and healthcare products",
    productCount: 33,
    icon: "💊"
  },
  {
    id: 8,
    name: "Clothing",
    slug: "clothing",
    image: "https://images.pexels.com/photos/4085433/pexels-photo-4085433.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400",
    description: "Fashionable outfits for every season",
    productCount: 29,
    icon: "👕"
  }
];

const generateReviews = (count: number): Review[] => {
  const names = ["Sarah M.", "John D.", "Emily R.", "Mike T.", "Lisa K.", "David W.", "Anna P.", "Chris B.", "Jessica L.", "Ryan H."];
  const comments = [
    "My pet absolutely loves this! Great quality and fast shipping.",
    "Exceeded my expectations. Will definitely buy again!",
    "Perfect for my fur baby. Highly recommend to all pet owners.",
    "Good product but shipping took a bit longer than expected.",
    "Amazing quality! My dog/cat can't get enough of it.",
    "Best purchase I've made for my pet this year!",
    "Solid product, fair price. Very satisfied.",
    "My pet was hesitant at first but now loves it!",
    "Great value for money. The quality is outstanding.",
    "Exactly as described. My pet is so happy with this!"
  ];
  
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    userName: names[i % names.length],
    rating: Math.floor(Math.random() * 2) + 4,
    comment: comments[i % comments.length],
    date: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString().split('T')[0],
    verified: Math.random() > 0.3
  }));
};

export const products: Product[] = [
  {
    id: 1,
    name: "Premium Organic Dog Food - Chicken & Rice",
    price: 49.99,
    originalPrice: 64.99,
    discount: 23,
    sku: "PH-DF-001",
    images: [
      "https://images.pexels.com/photos/13701757/pexels-photo-13701757.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600",
      "https://images.pexels.com/photos/25695963/pexels-photo-25695963.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600",
      "https://images.pexels.com/photos/34799219/pexels-photo-34799219.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600"
    ],
    description: "Our Premium Organic Dog Food is crafted with real free-range chicken and wholesome brown rice, providing complete and balanced nutrition for your beloved companion. Made with no artificial preservatives, colors, or flavors. Rich in protein and essential nutrients to support your dog's health, energy, and shiny coat.",
    shortDescription: "Organic chicken & rice formula for complete nutrition",
    stockQuantity: 150,
    brand: "PawsHub Naturals",
    category: "Dog Food",
    categoryId: 1,
    reviews: generateReviews(8),
    rating: 4.8,
    ratingCount: 234,
    tags: ["organic", "grain-free", "premium"],
    isBestSeller: true,
    isFeatured: true,
    specifications: {
      "Weight": "15 lbs (6.8 kg)",
      "Protein Content": "28%",
      "Fat Content": "15%",
      "Fiber": "4%",
      "Life Stage": "Adult",
      "Breed Size": "All Breeds"
    }
  },
  {
    id: 2,
    name: "Interactive Puzzle Toy - Brain Teaser",
    price: 24.99,
    originalPrice: 32.99,
    discount: 24,
    sku: "PH-TY-001",
    images: [
      "https://images.pexels.com/photos/32070608/pexels-photo-32070608.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600",
      "https://images.pexels.com/photos/32070609/pexels-photo-32070609.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600",
      "https://images.pexels.com/photos/14084426/pexels-photo-14084426.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600"
    ],
    description: "Keep your dog mentally stimulated with our Interactive Puzzle Toy. Features multiple difficulty levels to challenge your pet's problem-solving skills. Made from durable, non-toxic materials that are safe for aggressive chewers. Helps reduce boredom and destructive behavior.",
    shortDescription: "Multi-level puzzle toy for mental stimulation",
    stockQuantity: 89,
    brand: "PawPlay",
    category: "Toys & Treats",
    categoryId: 3,
    reviews: generateReviews(6),
    rating: 4.6,
    ratingCount: 178,
    tags: ["interactive", "durable", "brain-training"],
    isNew: true,
    isFeatured: true,
    specifications: {
      "Material": "BPA-Free Plastic",
      "Size": "10\" x 10\" x 3\"",
      "Difficulty Levels": "3",
      "Suitable For": "Medium to Large Dogs",
      "Dishwasher Safe": "Yes"
    }
  },
  {
    id: 3,
    name: "Luxury Orthopedic Pet Bed - Memory Foam",
    price: 79.99,
    originalPrice: 99.99,
    discount: 20,
    sku: "PH-BD-001",
    images: [
      "https://images.pexels.com/photos/18414753/pexels-photo-18414753.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600",
      "https://images.pexels.com/photos/36198058/pexels-photo-36198058.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600",
      "https://images.pexels.com/photos/103651/pexels-photo-103651.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600"
    ],
    description: "Give your pet the ultimate sleeping experience with our Luxury Orthopedic Pet Bed. Features 4-inch memory foam that contours to your pet's body, providing superior joint support. The removable, machine-washable cover makes cleaning a breeze. Perfect for senior pets or those with arthritis.",
    shortDescription: "Memory foam orthopedic bed for ultimate comfort",
    stockQuantity: 45,
    brand: "DreamPaws",
    category: "Beds & Blankets",
    categoryId: 4,
    reviews: generateReviews(10),
    rating: 4.9,
    ratingCount: 312,
    tags: ["orthopedic", "memory-foam", "washable"],
    isBestSeller: true,
    isFeatured: true,
    specifications: {
      "Size": "36\" x 28\" x 6\"",
      "Foam Type": "Memory Foam",
      "Cover Material": "Microsuede",
      "Machine Washable": "Yes",
      "Weight Capacity": "Up to 80 lbs",
      "Anti-Slip Bottom": "Yes"
    }
  },
  {
    id: 4,
    name: "Premium Leather Collar - Handcrafted",
    price: 34.99,
    sku: "PH-CL-001",
    images: [
      "https://images.pexels.com/photos/12002618/pexels-photo-12002618.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600",
      "https://images.pexels.com/photos/4255534/pexels-photo-4255534.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600",
      "https://images.pexels.com/photos/28704691/pexels-photo-28704691.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600"
    ],
    description: "Handcrafted from genuine Italian leather, this premium collar combines style with durability. Features a solid brass buckle and D-ring for leash attachment. Soft padding on the inside ensures all-day comfort for your pet.",
    shortDescription: "Handcrafted Italian leather with brass hardware",
    stockQuantity: 67,
    brand: "PawsHub Premium",
    category: "Collars & Leashes",
    categoryId: 5,
    reviews: generateReviews(5),
    rating: 4.7,
    ratingCount: 156,
    tags: ["leather", "premium", "handcrafted"],
    isNew: true,
    specifications: {
      "Material": "Genuine Italian Leather",
      "Hardware": "Solid Brass",
      "Width": "1 inch",
      "Sizes Available": "S, M, L, XL",
      "Padding": "Soft Neoprene"
    }
  },
  {
    id: 5,
    name: "Grain-Free Cat Food - Wild Salmon",
    price: 39.99,
    originalPrice: 49.99,
    discount: 20,
    sku: "PH-CF-001",
    images: [
      "https://images.pexels.com/photos/37220239/pexels-photo-37220239.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600",
      "https://images.pexels.com/photos/33444883/pexels-photo-33444883.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600",
      "https://images.pexels.com/photos/19970832/pexels-photo-19970832.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600"
    ],
    description: "Premium grain-free cat food made with wild-caught salmon as the first ingredient. Enriched with omega fatty acids for a healthy coat, taurine for heart health, and probiotics for digestive support. No corn, wheat, soy, or artificial ingredients.",
    shortDescription: "Wild salmon grain-free formula for cats",
    stockQuantity: 120,
    brand: "PawsHub Naturals",
    category: "Cat Food",
    categoryId: 2,
    reviews: generateReviews(7),
    rating: 4.7,
    ratingCount: 198,
    tags: ["grain-free", "salmon", "natural"],
    isBestSeller: true,
    specifications: {
      "Weight": "12 lbs (5.4 kg)",
      "Protein Content": "32%",
      "Fat Content": "16%",
      "Life Stage": "All Life Stages",
      "Main Ingredient": "Wild-Caught Salmon"
    }
  },
  {
    id: 6,
    name: "Cozy Winter Jacket - Waterproof",
    price: 44.99,
    originalPrice: 59.99,
    discount: 25,
    sku: "PH-CT-001",
    images: [
      "https://images.pexels.com/photos/15840816/pexels-photo-15840816.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600",
      "https://images.pexels.com/photos/4085433/pexels-photo-4085433.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600",
      "https://images.pexels.com/photos/5455709/pexels-photo-5455709.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600"
    ],
    description: "Keep your pet warm and dry with our premium waterproof winter jacket. Features a fleece-lined interior for warmth, reflective strips for nighttime visibility, and an adjustable velcro closure for the perfect fit. Easy to put on and take off.",
    shortDescription: "Waterproof fleece-lined jacket for cold weather",
    stockQuantity: 78,
    brand: "PawFashion",
    category: "Clothing",
    categoryId: 8,
    reviews: generateReviews(9),
    rating: 4.5,
    ratingCount: 145,
    tags: ["waterproof", "winter", "reflective"],
    isNew: true,
    isFeatured: true,
    specifications: {
      "Material": "Waterproof Nylon",
      "Lining": "Fleece",
      "Sizes": "XS to XXL",
      "Reflective": "Yes",
      "Machine Washable": "Yes"
    }
  },
  {
    id: 7,
    name: "Retractable Dog Leash - 26ft",
    price: 29.99,
    sku: "PH-CL-002",
    images: [
      "https://images.pexels.com/photos/32255850/pexels-photo-32255850.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600",
      "https://images.pexels.com/photos/21714943/pexels-photo-21714943.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600",
      "https://images.pexels.com/photos/13585647/pexels-photo-13585647.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600"
    ],
    description: "Our premium retractable leash extends up to 26 feet, giving your dog freedom to explore while you maintain control. Features a one-button brake and lock system, ergonomic handle, and heavy-duty nylon cord. Built-in LED light and waste bag dispenser.",
    shortDescription: "26ft retractable leash with LED & bag dispenser",
    stockQuantity: 95,
    brand: "PawsHub",
    category: "Collars & Leashes",
    categoryId: 5,
    reviews: generateReviews(4),
    rating: 4.4,
    ratingCount: 167,
    tags: ["retractable", "LED", "durable"],
    specifications: {
      "Length": "26 feet",
      "Weight Capacity": "Up to 110 lbs",
      "Material": "Heavy-Duty Nylon",
      "Handle": "Ergonomic Rubber Grip",
      "Features": "LED Light, Bag Dispenser"
    }
  },
  {
    id: 8,
    name: "Natural Calming Supplement - Anxiety Relief",
    price: 27.99,
    originalPrice: 34.99,
    discount: 20,
    sku: "PH-HW-001",
    images: [
      "https://images.pexels.com/photos/20811929/pexels-photo-20811929.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600",
      "https://images.pexels.com/photos/20811928/pexels-photo-20811928.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600",
      "https://images.pexels.com/photos/34799219/pexels-photo-34799219.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600"
    ],
    description: "Help your pet relax naturally with our veterinarian-recommended calming supplement. Contains chamomile, valerian root, and L-theanine. Perfect for thunderstorms, fireworks, travel, and separation anxiety. Soft chew formula that pets love.",
    shortDescription: "Natural anxiety relief with chamomile & valerian",
    stockQuantity: 200,
    brand: "PetCalm",
    category: "Health & Wellness",
    categoryId: 7,
    reviews: generateReviews(6),
    rating: 4.6,
    ratingCount: 189,
    tags: ["natural", "calming", "supplement"],
    isBestSeller: true,
    specifications: {
      "Count": "90 Soft Chews",
      "Active Ingredients": "Chamomile, Valerian Root, L-Theanine",
      "For": "Dogs & Cats",
      "Flavor": "Chicken",
      "Vet Recommended": "Yes"
    }
  },
  {
    id: 9,
    name: "Self-Cleaning Slicker Brush",
    price: 19.99,
    sku: "PH-GR-001",
    images: [
      "https://images.pexels.com/photos/8842205/pexels-photo-8842205.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600",
      "https://images.pexels.com/photos/27680249/pexels-photo-27680249.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600",
      "https://images.pexels.com/photos/15375962/pexels-photo-15375962.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600"
    ],
    description: "Make grooming a breeze with our Self-Cleaning Slicker Brush. Fine bent wire bristles gently remove tangles, mats, and loose fur. Simply press the button to retract bristles and wipe away collected hair. Suitable for all coat types.",
    shortDescription: "One-click self-cleaning brush for all coat types",
    stockQuantity: 130,
    brand: "GroomPro",
    category: "Grooming",
    categoryId: 6,
    reviews: generateReviews(5),
    rating: 4.5,
    ratingCount: 201,
    tags: ["self-cleaning", "grooming", "all-coats"],
    isNew: true,
    isFeatured: true,
    specifications: {
      "Bristle Type": "Fine Bent Wire",
      "Handle": "Ergonomic Non-Slip",
      "Self-Cleaning": "Yes",
      "Suitable For": "All Coat Types",
      "Size": "Medium"
    }
  },
  {
    id: 10,
    name: "Plush Squeaky Toy Set - 6 Pack",
    price: 18.99,
    originalPrice: 24.99,
    discount: 24,
    sku: "PH-TY-002",
    images: [
      "https://images.pexels.com/photos/14084426/pexels-photo-14084426.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600",
      "https://images.pexels.com/photos/11605233/pexels-photo-11605233.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600",
      "https://images.pexels.com/photos/32070609/pexels-photo-32070609.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600"
    ],
    description: "A delightful set of 6 plush squeaky toys in adorable animal shapes. Made with reinforced stitching for durability. Built-in squeakers provide hours of entertainment. Soft and cuddly for naptime too!",
    shortDescription: "6 adorable plush squeaky toys for hours of fun",
    stockQuantity: 200,
    brand: "PawPlay",
    category: "Toys & Treats",
    categoryId: 3,
    reviews: generateReviews(7),
    rating: 4.3,
    ratingCount: 267,
    tags: ["plush", "squeaky", "value-pack"],
    isBestSeller: true,
    specifications: {
      "Count": "6 Toys",
      "Material": "Plush with Reinforced Stitching",
      "Size": "5-7 inches each",
      "Squeaker": "Built-in",
      "Suitable For": "Small to Medium Dogs"
    }
  },
  {
    id: 11,
    name: "Automatic Pet Water Fountain - 2.5L",
    price: 39.99,
    originalPrice: 54.99,
    discount: 27,
    sku: "PH-HW-002",
    images: [
      "https://images.pexels.com/photos/37220239/pexels-photo-37220239.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600",
      "https://images.pexels.com/photos/19970832/pexels-photo-19970832.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600",
      "https://images.pexels.com/photos/34001258/pexels-photo-34001258.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600"
    ],
    description: "Encourage your pet to drink more water with our Automatic Pet Water Fountain. Features a triple filtration system, ultra-quiet pump, and LED indicator. The 2.5L capacity ensures fresh water for days. BPA-free materials safe for all pets.",
    shortDescription: "Ultra-quiet water fountain with triple filtration",
    stockQuantity: 65,
    brand: "AquaPaws",
    category: "Health & Wellness",
    categoryId: 7,
    reviews: generateReviews(8),
    rating: 4.7,
    ratingCount: 234,
    tags: ["automatic", "filtered", "quiet"],
    isNew: true,
    specifications: {
      "Capacity": "2.5 Liters",
      "Filtration": "Triple Filter System",
      "Noise Level": "< 30dB",
      "Power": "USB Powered",
      "Material": "BPA-Free PP"
    }
  },
  {
    id: 12,
    name: "Heated Cat Bed - Self-Warming",
    price: 54.99,
    originalPrice: 69.99,
    discount: 21,
    sku: "PH-BD-002",
    images: [
      "https://images.pexels.com/photos/103651/pexels-photo-103651.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600",
      "https://images.pexels.com/photos/20810654/pexels-photo-20810654.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600",
      "https://images.pexels.com/photos/19500831/pexels-photo-19500831.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600"
    ],
    description: "Our self-warming cat bed uses innovative thermal technology to reflect your cat's body heat, creating a cozy and warm sleeping environment without electricity. The ultra-soft faux fur surface and bolstered sides provide security and comfort.",
    shortDescription: "Self-warming thermal bed with faux fur lining",
    stockQuantity: 55,
    brand: "DreamPaws",
    category: "Beds & Blankets",
    categoryId: 4,
    reviews: generateReviews(6),
    rating: 4.8,
    ratingCount: 178,
    tags: ["self-warming", "thermal", "cozy"],
    isFeatured: true,
    specifications: {
      "Size": "20\" Round",
      "Material": "Faux Fur & Thermal Core",
      "Heating": "Self-Warming (No Electricity)",
      "Machine Washable": "Yes",
      "Anti-Slip": "Yes"
    }
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    avatar: "https://images.pexels.com/photos/7752806/pexels-photo-7752806.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=100&w=100",
    petName: "Max",
    petType: "Golden Retriever",
    rating: 5,
    text: "PawsHub has been a game-changer for us! Max loves the organic dog food and the memory foam bed has really helped with his joint issues. The quality is outstanding and delivery is always on time.",
    location: "New York, NY"
  },
  {
    id: 2,
    name: "James Rodriguez",
    avatar: "https://images.pexels.com/photos/30909555/pexels-photo-30909555.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=100&w=100",
    petName: "Luna",
    petType: "Siamese Cat",
    rating: 5,
    text: "I've tried many pet stores but PawsHub stands out with their premium quality products. Luna is so much healthier since we switched to their grain-free cat food. The customer service is exceptional!",
    location: "Los Angeles, CA"
  },
  {
    id: 3,
    name: "Emily Chen",
    avatar: "https://images.pexels.com/photos/28683175/pexels-photo-28683175.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=100&w=100",
    petName: "Buddy",
    petType: "Labrador",
    rating: 5,
    text: "The interactive puzzle toys keep Buddy entertained for hours! I love that PawsHub focuses on natural, safe products. Their rewards program is amazing too - we've saved so much already!",
    location: "Chicago, IL"
  },
  {
    id: 4,
    name: "Michael Thompson",
    avatar: "https://images.pexels.com/photos/29112297/pexels-photo-29112297.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=100&w=100",
    petName: "Charlie",
    petType: "Husky",
    rating: 4,
    text: "Great selection and fast shipping! Charlie loves his new winter jacket - it's waterproof and keeps him warm on our mountain hikes. The retractable leash is also top-notch quality.",
    location: "Denver, CO"
  }
];

export const blogPosts = [
  {
    id: 1,
    title: "10 Essential Nutrition Tips for Your Dog's Health",
    excerpt: "Discover the key nutrients your dog needs for a long, healthy life. From protein to vitamins, we cover everything you need to know.",
    image: "https://images.pexels.com/photos/25695963/pexels-photo-25695963.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    category: "Nutrition",
    date: "2024-12-15",
    readTime: "5 min read"
  },
  {
    id: 2,
    title: "How to Choose the Perfect Toy for Your Cat",
    excerpt: "Not all toys are created equal. Learn what makes a great cat toy and keep your feline friend engaged and active.",
    image: "https://images.pexels.com/photos/37220239/pexels-photo-37220239.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    category: "Cat Care",
    date: "2024-12-10",
    readTime: "4 min read"
  },
  {
    id: 3,
    title: "Winter Care Guide: Keeping Your Pet Warm & Safe",
    excerpt: "As temperatures drop, your pets need extra care. Here's your complete guide to winter pet care and safety.",
    image: "https://images.pexels.com/photos/11249182/pexels-photo-11249182.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    category: "Seasonal",
    date: "2024-12-05",
    readTime: "6 min read"
  }
];

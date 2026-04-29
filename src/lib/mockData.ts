// ===========================
// TYPES
// ===========================
export interface Book {
  id: string;
  title: string;
  author: string;
  publisherId: string;
  publisherName: string;
  price: number;
  originalPrice?: number;
  cover: string;
  backCover?: string;
  samplePage?: string;
  category: string;
  year: number;
  coverType: 'فني' | 'ورقي';
  rating: number;
  reviews: number;
  stock: number;
  isNew?: boolean;
  isBestseller?: boolean;
  description: string;
  tags: string[];
}

export interface Publisher {
  id: string;
  name: string;
  logo: string;
  banner: string;
  booksCount: number;
  isSponsored: boolean;
  description: string;
  rating: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
  count: number;
  color: string;
}

export interface Order {
  id: string;
  date: string;
  status: 'preparing' | 'shipping' | 'delivered';
  items: { book: Book; quantity: number }[];
  total: number;
  isGift: boolean;
  giftMessage?: string;
}

// ===========================
// MOCK PUBLISHERS
// ===========================
export const publishers: Publisher[] = [
  {
    id: 'dar-shorouk',
    name: 'دار الشروق',
    logo: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=100&h=100&fit=crop',
    banner: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=200&fit=crop',
    booksCount: 248,
    isSponsored: true,
    description: 'دار نشر عريقة تأسست عام 1968',
    rating: 4.8,
  },
  {
    id: 'dar-madar',
    name: 'منشورات المدار',
    logo: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=100&h=100&fit=crop',
    banner: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=200&fit=crop',
    booksCount: 183,
    isSponsored: true,
    description: 'متخصصة في الأدب العربي والترجمة',
    rating: 4.6,
  },
  {
    id: 'dar-hayat',
    name: 'دار الحياة',
    logo: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=100&h=100&fit=crop',
    banner: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=200&fit=crop',
    booksCount: 97,
    isSponsored: true,
    description: 'دار نشر متخصصة في العلوم الإنسانية',
    rating: 4.4,
  },
  {
    id: 'dar-afaq',
    name: 'دار الآفاق',
    logo: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=100&h=100&fit=crop',
    banner: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=400&h=200&fit=crop',
    booksCount: 156,
    isSponsored: false,
    description: 'روايات وقصص من حول العالم',
    rating: 4.5,
  },
  {
    id: 'dar-ruya',
    name: 'دار رؤيا',
    logo: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=100&h=100&fit=crop',
    banner: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=200&fit=crop',
    booksCount: 74,
    isSponsored: false,
    description: 'الفكر والفلسفة والأدب',
    rating: 4.7,
  },
  {
    id: 'dar-misr',
    name: 'دار مصر للطباعة',
    logo: 'https://images.unsplash.com/photo-1522211988038-6bf7f7f1295a?w=100&h=100&fit=crop',
    banner: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&h=200&fit=crop',
    booksCount: 312,
    isSponsored: false,
    description: 'أقدم دور النشر في مصر',
    rating: 4.3,
  },
];

// ===========================
// MOCK CATEGORIES
// ===========================
export const categories: Category[] = [
  {
    id: 'novels',
    name: 'روايات',
    icon: '📖',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=500&fit=crop',
    count: 1240,
    color: '#8B4513',
  },
  {
    id: 'history',
    name: 'تاريخ وحضارة',
    icon: '🏛️',
    image: 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=400&h=500&fit=crop',
    count: 568,
    color: '#2F4F4F',
  },
  {
    id: 'science',
    name: 'علوم وتكنولوجيا',
    icon: '🔬',
    image: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=400&h=500&fit=crop',
    count: 432,
    color: '#1a3a5c',
  },
  {
    id: 'philosophy',
    name: 'فلسفة وفكر',
    icon: '🧠',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&h=500&fit=crop',
    count: 289,
    color: '#4a2c6e',
  },
  {
    id: 'poetry',
    name: 'شعر وأدب',
    icon: '🪶',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=500&fit=crop',
    count: 673,
    color: '#5c3d2e',
  },
  {
    id: 'business',
    name: 'أعمال وريادة',
    icon: '💼',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop',
    count: 384,
    color: '#1c3a1c',
  },
  {
    id: 'religion',
    name: 'دين وروحانيات',
    icon: '☪️',
    image: 'https://images.unsplash.com/photo-1585435421671-0c16764628a7?w=400&h=500&fit=crop',
    count: 812,
    color: '#3d2b1f',
  },
  {
    id: 'children',
    name: 'أطفال وناشئة',
    icon: '🌟',
    image: 'https://images.unsplash.com/photo-1566004100631-35d015d6a491?w=400&h=500&fit=crop',
    count: 497,
    color: '#1a4a3a',
  },
];

// ===========================
// MOCK BOOKS
// ===========================
export const books: Book[] = [
  {
    id: '1',
    title: 'مئة عام من العزلة',
    author: 'غابرييل غارسيا ماركيز',
    publisherId: 'dar-shorouk',
    publisherName: 'دار الشروق',
    price: 12500,
    originalPrice: 15000,
    cover: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=420&fit=crop',
    backCover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=420&fit=crop',
    samplePage: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=300&h=420&fit=crop',
    category: 'novels',
    year: 2023,
    coverType: 'فني',
    rating: 4.9,
    reviews: 2847,
    stock: 15,
    isNew: false,
    isBestseller: true,
    description: 'رواية ماركيز الأشهر، ملحمة عائلة بوينديا على مدى مئة عام في براعدو الخيالية.',
    tags: ['رواية', 'كلاسيكي', 'مترجم'],
  },
  {
    id: '2',
    title: 'الخيميائي',
    author: 'باولو كويلو',
    publisherId: 'dar-madar',
    publisherName: 'منشورات المدار',
    price: 8500,
    cover: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=300&h=420&fit=crop',
    backCover: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300&h=420&fit=crop',
    category: 'novels',
    year: 2022,
    coverType: 'ورقي',
    rating: 4.7,
    reviews: 1234,
    stock: 8,
    isNew: false,
    isBestseller: true,
    description: 'رحلة سانتياغو الراعي الأندلسي نحو كنزه المخبوء، وتعلمه لغة الكون.',
    tags: ['رواية', 'روحانيات', 'مترجم'],
  },
  {
    id: '3',
    title: 'لا تحزن',
    author: 'عائض القرني',
    publisherId: 'dar-hayat',
    publisherName: 'دار الحياة',
    price: 10000,
    cover: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=300&h=420&fit=crop',
    category: 'religion',
    year: 2023,
    coverType: 'فني',
    rating: 4.8,
    reviews: 3621,
    stock: 0,
    isBestseller: true,
    description: 'كتاب في التفاؤل والثقة بالله وتجاوز محن الحياة.',
    tags: ['دين', 'تنمية ذاتية'],
  },
  {
    id: '4',
    title: 'ألف شمس مشرقة',
    author: 'خالد حسيني',
    publisherId: 'dar-afaq',
    publisherName: 'دار الآفاق',
    price: 11000,
    originalPrice: 13500,
    cover: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=420&fit=crop',
    category: 'novels',
    year: 2024,
    coverType: 'فني',
    rating: 4.8,
    reviews: 1987,
    stock: 22,
    isNew: true,
    description: 'قصة نساء أفغانستان في ظل الحرب والأمل والصداقة الأبدية.',
    tags: ['رواية', 'إنسانيات', 'مترجم'],
  },
  {
    id: '5',
    title: 'صاحب الظل الطويل',
    author: 'جين ويبستر',
    publisherId: 'dar-ruya',
    publisherName: 'دار رؤيا',
    price: 7000,
    cover: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=300&h=420&fit=crop',
    category: 'novels',
    year: 2023,
    coverType: 'ورقي',
    rating: 4.5,
    reviews: 756,
    stock: 5,
    description: 'رواية رسائل ساحرة لفتاة تبحث عن راعيها الغامض.',
    tags: ['رواية', 'كلاسيكي'],
  },
  {
    id: '6',
    title: 'حضارة العرب',
    author: 'غوستاف لوبون',
    publisherId: 'dar-misr',
    publisherName: 'دار مصر للطباعة',
    price: 18000,
    cover: 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=300&h=420&fit=crop',
    category: 'history',
    year: 2022,
    coverType: 'فني',
    rating: 4.9,
    reviews: 4120,
    stock: 3,
    isBestseller: true,
    description: 'دراسة شاملة لحضارة العرب وإسهاماتهم في الفكر الإنساني.',
    tags: ['تاريخ', 'حضارة', 'مترجم'],
  },
  {
    id: '7',
    title: 'فن اللامبالاة',
    author: 'مارك مانسون',
    publisherId: 'dar-shorouk',
    publisherName: 'دار الشروق',
    price: 9500,
    cover: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=420&fit=crop',
    category: 'business',
    year: 2024,
    coverType: 'ورقي',
    rating: 4.3,
    reviews: 2341,
    stock: 17,
    isNew: true,
    description: 'دليل عملي مثير للجدل للعيش بهدوء في عالم مليء بالضوضاء.',
    tags: ['تنمية ذاتية', 'مترجم'],
  },
  {
    id: '8',
    title: 'موبي ديك',
    author: 'هيرمان ملفيل',
    publisherId: 'dar-madar',
    publisherName: 'منشورات المدار',
    price: 14000,
    cover: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=300&h=420&fit=crop',
    category: 'novels',
    year: 2021,
    coverType: 'فني',
    rating: 4.6,
    reviews: 893,
    stock: 9,
    description: 'الرواية الملحمية الأمريكية الكبرى عن الصياد الهائم وراء الحوت الأبيض.',
    tags: ['رواية', 'كلاسيكي', 'مترجم'],
  },
  {
    id: '9',
    title: 'قواعد العشق الأربعون',
    author: 'إليف شافاق',
    publisherId: 'dar-hayat',
    publisherName: 'دار الحياة',
    price: 11500,
    originalPrice: 14000,
    cover: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=300&h=420&fit=crop',
    category: 'philosophy',
    year: 2023,
    coverType: 'فني',
    rating: 4.9,
    reviews: 5632,
    stock: 28,
    isBestseller: true,
    description: 'رحلة موازية بين الحاضر وبين جلال الدين الرومي وشمس التبريزي.',
    tags: ['رواية', 'فلسفة', 'صوفي'],
  },
  {
    id: '10',
    title: 'النبي',
    author: 'جبران خليل جبران',
    publisherId: 'dar-ruya',
    publisherName: 'دار رؤيا',
    price: 6000,
    cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=420&fit=crop',
    category: 'poetry',
    year: 2022,
    coverType: 'فني',
    rating: 4.9,
    reviews: 7891,
    stock: 45,
    isBestseller: true,
    description: 'تحفة جبران الخالدة — تأملات في الحياة والحب والموت.',
    tags: ['شعر', 'فلسفة', 'كلاسيكي'],
  },
  {
    id: '11',
    title: 'في مديح الفلسفة',
    author: 'موريس مرلو-بونتي',
    publisherId: 'dar-afaq',
    publisherName: 'دار الآفاق',
    price: 8000,
    cover: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=300&h=420&fit=crop',
    category: 'philosophy',
    year: 2024,
    coverType: 'ورقي',
    rating: 4.4,
    reviews: 342,
    stock: 11,
    isNew: true,
    description: 'مقاربة فينومينولوجية لمعنى الفلسفة في العالم الحديث.',
    tags: ['فلسفة', 'مترجم'],
  },
  {
    id: '12',
    title: 'جريمة ودهاء',
    author: 'فيودور دوستويفسكي',
    publisherId: 'dar-misr',
    publisherName: 'دار مصر للطباعة',
    price: 13000,
    cover: 'https://images.unsplash.com/photo-1522211988038-6bf7f7f1295a?w=300&h=420&fit=crop',
    category: 'novels',
    year: 2021,
    coverType: 'فني',
    rating: 4.8,
    reviews: 4556,
    stock: 6,
    isBestseller: true,
    description: 'التحفة الأدبية الكبرى لدوستويفسكي في الجريمة والعقاب والإنسان.',
    tags: ['رواية', 'كلاسيكي', 'مترجم'],
  },
];

// ===========================
// HELPER DATA
// ===========================
export const newArrivals = books.filter(b => b.isNew);
export const bestsellers = books.filter(b => b.isBestseller);
export const nearbyBooks = [...books].sort(() => Math.random() - 0.5).slice(0, 6);
export const sponsoredPublishers = publishers.filter(p => p.isSponsored);

export const getBooksByPublisher = (publisherId: string) =>
  books.filter(b => b.publisherId === publisherId);

export const getBooksByCategory = (categoryId: string) =>
  books.filter(b => b.category === categoryId);

export const getBookById = (id: string) =>
  books.find(b => b.id === id);

export const searchBooks = (query: string) => {
  const q = query.toLowerCase();
  return books.filter(b =>
    b.title.includes(q) ||
    b.author.includes(q) ||
    b.publisherName.includes(q) ||
    b.tags.some(t => t.includes(q))
  );
};

export const formatPrice = (price: number) =>
  new Intl.NumberFormat('ar-IQ', {
    style: 'decimal',
    minimumFractionDigits: 0,
  }).format(price) + ' د.ع';

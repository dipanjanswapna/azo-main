
export interface ProductVariant {
  sku: string;
  color?: string;
  size?: string;
  model?: string;
  priceModifier: number;
  stock: number;
  image?: string;
}

export interface Specification {
  label: string;
  value: string;
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
  images?: string[];
}

export interface Product {
  id: string;
  name: string;
  description: string;
  motherCategory: string;
  category: string;
  subCategory: string;
  brand: string;
  price: number;
  oldPrice?: number;
  image: string;
  features: string[];
  rating: number;
  reviewsCount: number;
  stock?: number;
  discount?: number;
  baseSku: string;
  variants?: ProductVariant[];
  specifications?: Specification[];
  highlights?: string[];
  warranty?: string;
  manufacturerInfo?: string;
  deliveryDetails?: string;
  reviews?: Review[];
  color?: string;
  isPreOrder?: boolean;
  isPreBook?: boolean;
  releaseDate?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Sync Prime Headphones',
    description: 'Experience crystal clear audio with our flagship wireless headphones.',
    motherCategory: 'Laptop',
    category: 'Audio',
    subCategory: 'Over-Ear Headphones',
    brand: 'Sony',
    price: 249.99,
    oldPrice: 299.99,
    image: 'https://picsum.photos/seed/headphone/600/600',
    features: ['40h Battery', 'Noise Cancellation'],
    rating: 4.8,
    reviewsCount: 128,
    stock: 45,
    discount: 17,
    baseSku: 'SP-H-100',
    color: 'Midnight Black',
    variants: [
      { sku: 'SP-H-100-BLK', color: 'Midnight Black', model: 'Pro', priceModifier: 0, stock: 20, image: 'https://picsum.photos/seed/hp-black/600/600' },
      { sku: 'SP-H-100-WHT', color: 'Arctic White', model: 'Pro', priceModifier: 0, stock: 15, image: 'https://picsum.photos/seed/hp-white/600/600' },
    ],
    highlights: ['Active Noise Cancellation', 'Hi-Fi Audio', 'Memory Foam'],
    specifications: [{ label: 'Driver Size', value: '40mm' }],
    warranty: '2 Years Manufacturer Warranty',
    deliveryDetails: 'Standard Delivery: 3-5 Business Days',
    reviews: [{ id: 'r1', user: 'Alex J.', rating: 5, comment: 'Best quality!', date: '2024-02-15' }]
  },
  {
    id: '2',
    name: 'SyncWatch Pro 2',
    description: 'The ultimate fitness companion with advanced sensors and 7-day battery life.',
    motherCategory: 'Electronics',
    category: 'Wearables',
    subCategory: 'Smart Watches',
    brand: 'Samsung',
    price: 159.99,
    oldPrice: 199.99,
    image: 'https://picsum.photos/seed/watch/600/600',
    features: ['OLED Display', 'Waterproof'],
    rating: 4.5,
    reviewsCount: 85,
    stock: 12,
    discount: 20,
    baseSku: 'SW-P2-200',
    color: 'Silver',
    specifications: [{ label: 'Display', value: 'LTPO OLED' }],
    warranty: '1 Year Limited Warranty',
    deliveryDetails: 'Free doorstep delivery',
    reviews: [{ id: 'r3', user: 'Mike K.', rating: 5, comment: 'Solid battery.', date: '2024-01-20' }]
  },
  {
    id: 'laptop-1',
    name: 'MacBook Pro M3 Max',
    description: 'The most advanced chips ever built for a personal computer.',
    motherCategory: 'Laptop',
    category: 'Apple',
    subCategory: 'Workstation',
    brand: 'Apple',
    price: 3499.99,
    oldPrice: 3799.99,
    discount: 8,
    image: 'https://picsum.photos/seed/macbook/600/600',
    features: ['M3 Max Chip', '32GB RAM', '1TB SSD'],
    rating: 4.9,
    reviewsCount: 42,
    stock: 15,
    baseSku: 'MBP-M3-MAX',
    highlights: ['Liquid Retina XDR', '18-core GPU', 'Up to 22h battery']
  },
  {
    id: 'laptop-2',
    name: 'ASUS ROG Zephyrus G14',
    description: 'Powerful gaming performance in a compact 14-inch chassis.',
    motherCategory: 'Laptop',
    category: 'ASUS',
    subCategory: 'Gaming',
    brand: 'ASUS',
    price: 1899.99,
    oldPrice: 2099.99,
    discount: 10,
    image: 'https://picsum.photos/seed/zephyrus/600/600',
    features: ['RTX 4070', 'AMD Ryzen 9', 'Nebula Display'],
    rating: 4.7,
    reviewsCount: 89,
    stock: 8,
    baseSku: 'ASUS-ROG-G14',
    highlights: ['165Hz QHD+', 'AniMe Matrix', 'Ultra-Portable Gaming']
  },
  {
    id: 'laptop-3',
    name: 'Dell XPS 15 9530',
    description: 'Immerse yourself in content with bright, color-rich panels.',
    motherCategory: 'Laptop',
    category: 'Dell',
    subCategory: 'Ultrabook',
    brand: 'Dell',
    price: 2199.99,
    oldPrice: 2399.99,
    discount: 8,
    image: 'https://picsum.photos/seed/xps/600/600',
    features: ['13th Gen i9', '3.5K OLED', 'RTX 4060'],
    rating: 4.6,
    reviewsCount: 56,
    stock: 10,
    baseSku: 'DELL-XPS-15',
    highlights: ['InfinityEdge Display', 'CNC Aluminum', 'Waves MaxxAudio']
  },
  {
    id: 'laptop-4',
    name: 'HP Spectre x360',
    description: 'Versatile 2-in-1 laptop with premium design and performance.',
    motherCategory: 'Laptop',
    category: 'HP',
    subCategory: '2-in-1',
    brand: 'HP',
    price: 1499.99,
    oldPrice: 1799.99,
    discount: 16,
    image: 'https://picsum.photos/seed/spectre/600/600',
    features: ['Intel Core i7', '4K Touch', '360 Hinge'],
    rating: 4.8,
    reviewsCount: 74,
    stock: 12,
    baseSku: 'HP-SPECTRE-360',
    highlights: ['OLED Touchscreen', 'Tilt Pen Included', 'Bang & Olufsen']
  },
  {
    id: 'laptop-5',
    name: 'Lenovo Legion Slim 7i',
    description: 'The world\'s most portable 16-inch AI-tuned gaming laptop.',
    motherCategory: 'Laptop',
    category: 'Lenovo',
    subCategory: 'Gaming',
    brand: 'Lenovo',
    price: 1699.99,
    image: 'https://picsum.photos/seed/legion/600/600',
    features: ['RTX 4070', 'i9-13900H', '240Hz Display'],
    rating: 4.7,
    reviewsCount: 63,
    stock: 20,
    baseSku: 'LENOVO-L7-SLIM',
    highlights: ['Coldfront 5.0', 'RGB Keyboard', 'PureSight Gaming']
  },
  {
    id: 'laptop-6',
    name: 'Microsoft Surface Laptop 5',
    description: 'Sleek and portable with the perfect balance of style and speed.',
    motherCategory: 'Laptop',
    category: 'Microsoft',
    subCategory: 'Ultrabook',
    brand: 'Microsoft',
    price: 1299.99,
    oldPrice: 1499.99,
    discount: 13,
    image: 'https://picsum.photos/seed/surface/600/600',
    features: ['PixelSense Touch', 'Thunderbolt 4', 'Alcantara Finish'],
    rating: 4.5,
    reviewsCount: 38,
    stock: 25,
    baseSku: 'MS-SURFACE-L5',
    highlights: ['Dolby Vision IQ', 'Studio Mics', 'Windows 11 Pro']
  },
  {
    id: 'laptop-7',
    name: 'Acer Predator Helios 16',
    description: 'Unlock maximum gaming power with high-end thermal solutions.',
    motherCategory: 'Laptop',
    category: 'Acer',
    subCategory: 'Gaming',
    brand: 'Acer',
    price: 1999.99,
    oldPrice: 2299.99,
    discount: 13,
    image: 'https://picsum.photos/seed/helios/600/600',
    features: ['RTX 4080', 'Mini LED 240Hz', 'Liquid Metal'],
    rating: 4.8,
    reviewsCount: 25,
    stock: 5,
    baseSku: 'ACER-HEL-16',
    highlights: ['5th Gen AeroBlade', 'G-SYNC Support', 'RGB Controller']
  },
  {
    id: 'laptop-8',
    name: 'Apple MacBook Air M3',
    description: 'Lean. Mean. M3 machine. Built for everywhere you go.',
    motherCategory: 'Laptop',
    category: 'Apple',
    subCategory: 'Ultrabook',
    brand: 'Apple',
    price: 1099.99,
    oldPrice: 1199.99,
    discount: 8,
    image: 'https://picsum.photos/seed/airm3/600/600',
    features: ['M3 Chip', 'Midnight Color', 'Silent Design'],
    rating: 4.9,
    reviewsCount: 112,
    stock: 30,
    baseSku: 'MBA-M3-13',
    highlights: ['MagSafe 3', '18h Battery Life', 'Liquid Retina']
  }
];

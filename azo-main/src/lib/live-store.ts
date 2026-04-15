import type { Product } from "@/app/lib/products";
import { apiClient } from "@/lib/api-client";

export interface LiveSubCategory {
  id: string;
  name: string;
  slug: string;
  image?: string;
  description?: string;
  categoryId: string;
}

export interface LiveCategory {
  id: string;
  name: string;
  slug: string;
  image?: string;
  description?: string;
  motherCategoryId: string;
  subCategories: LiveSubCategory[];
}

export interface LiveMotherCategory {
  id: string;
  name: string;
  slug: string;
  image?: string;
  bannerImage?: string;
  description?: string;
  colorHex?: string;
  categories: LiveCategory[];
}

export interface LiveProductApiItem {
  id: string;
  name: string;
  description?: string | null;
  price: number;
  discountPrice?: number | null;
  images: string[];
  tags?: string[];
  stock: number;
  brand?: string | null;
  sku?: string | null;
  unit?: string | null;
  rating?: number | null;
  reviewCount?: number | null;
  categoryId?: string | null;
  subCategoryId?: string | null;
  category?: string | null;
  categoryName?: string | null;
  subCategory?: string | null;
  subCategoryName?: string | null;
  motherCategoryName?: string | null;
  categorySlug?: string | null;
  subCategorySlug?: string | null;
  motherCategorySlug?: string | null;
  discountPercent?: number | null;
}

export function toUiProduct(item: LiveProductApiItem): Product {
  const hasDiscount = typeof item.discountPrice === "number" && item.discountPrice > 0;
  const currentPrice = hasDiscount ? Number(item.discountPrice) : Number(item.price || 0);
  const oldPrice = hasDiscount ? Number(item.price || 0) : undefined;
  const discount = hasDiscount && oldPrice && currentPrice < oldPrice
    ? Math.round(((oldPrice - currentPrice) / oldPrice) * 100)
    : undefined;

  return {
    id: item.id,
    name: item.name || "Unnamed Product",
    description: item.description || "",
    motherCategory: item.motherCategoryName || "",
    category: item.categoryName || item.category || "",
    subCategory: item.subCategoryName || item.subCategory || "",
    brand: item.brand || "Generic",
    price: currentPrice,
    oldPrice,
    image: item.images?.[0] || "https://picsum.photos/seed/placeholder/600/600",
    features: item.tags?.slice(0, 4) || [],
    rating: Number(item.rating || 4.8),
    reviewsCount: Number(item.reviewCount || 0),
    stock: Number(item.stock || 0),
    discount,
    baseSku: item.sku || item.id,
    variants: [],
    specifications: [],
    highlights: item.tags?.slice(0, 6) || [],
    warranty: "Official warranty available",
    manufacturerInfo: item.brand || undefined,
    deliveryDetails: "Standard delivery: 2-5 business days",
  };
}

export async function fetchMotherCategories() {
  const res = await apiClient<{ data: LiveMotherCategory[] }>("/api/categories/mother");
  return res.data || [];
}

export async function fetchShopProducts(limit = 120) {
  const res = await apiClient<{ data: { products: LiveProductApiItem[] } }>(`/api/products?limit=${limit}`);
  return res.data.products || [];
}


"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { apiClient } from "@/lib/api-client";
import {
  Package,
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  Loader2,
  RefreshCw,
  Filter,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  discountPrice?: number;
  stock: number;
  images: string[];
  brand?: string;
  isActive: boolean;
  uploadedByRole: string;
  createdAt: string;
}

interface ApiResponse {
  data: {
    products: Product[];
    pagination: { total: number; page: number; pages: number; limit: number };
  };
}

export default function AdminProductsPage() {
  const { toast } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page), limit: "12", includeInactive: "true" });
      if (search) params.set("search", search);
      if (category) params.set("category", category);

      const res = await apiClient<ApiResponse>(`/api/products?${params}`);
      setProducts(res.data.products);
      setTotalPages(res.data.pagination.pages);
      setTotal(res.data.pagination.total);
    } catch {
      toast({ title: "Failed to load products", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, [page, category]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchProducts();
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    setDeletingId(id);
    try {
      await apiClient(`/api/products/${id}`, { method: "DELETE" });
      toast({ title: "Product deleted", description: `"${name}" removed from catalog.` });
      fetchProducts();
    } catch {
      toast({ title: "Delete failed", variant: "destructive" });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 p-4 md:p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-pink-600 p-2.5 rounded-xl shadow-lg shadow-pink-600/20">
              <Package size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-neutral-900">
                Product <span className="text-pink-600">Catalog</span>
              </h1>
              <p className="text-[10px] font-black uppercase text-neutral-400 tracking-[0.2em]">
                {total} total products
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={fetchProducts}
              title="Refresh products"
              aria-label="Refresh products"
              className="h-11 px-4 bg-white border border-neutral-200 rounded-xl text-neutral-600 hover:bg-neutral-50 transition-all"
            >
              <RefreshCw size={16} />
            </button>
            <Link
              href="/admin/products/upload"
              id="add-product-btn"
              className="flex items-center gap-2 h-11 px-6 bg-pink-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-pink-700 transition-all shadow-lg shadow-pink-600/20"
            >
              <Plus size={16} /> Add Product
            </Link>
          </div>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="max-w-7xl mx-auto mb-6">
        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-4">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                id="product-search"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products…"
                className="w-full pl-11 pr-4 h-11 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-semibold text-neutral-900 outline-none focus:border-pink-600 focus:bg-white transition-all"
              />
            </div>
            <select
              id="product-filter-category"
              title="Filter by category"
              aria-label="Filter by category"
              value={category}
              onChange={(e) => { setCategory(e.target.value); setPage(1); }}
              className="h-11 px-4 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-semibold text-neutral-700 outline-none focus:border-pink-600 transition-all"
            >
              <option value="">All Categories</option>
              {["Electronics","Fashion","Home & Garden","Sports & Outdoors","Books","Beauty & Health","Food & Grocery"].map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <button
              type="submit"
              title="Apply filters"
              aria-label="Apply filters"
              className="h-11 px-6 bg-pink-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-pink-700 transition-all"
            >
              <Filter size={14} />
            </button>
          </form>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto">
        {loading ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 size={32} className="text-pink-600 animate-spin" />
          </div>
        ) : products.length === 0 ? (
          <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-16 text-center">
            <Package size={48} className="text-neutral-200 mx-auto mb-4" />
            <p className="text-lg font-black uppercase tracking-tight text-neutral-400">No products found</p>
            <Link
              href="/admin/products/upload"
              className="mt-6 inline-flex items-center gap-2 px-6 h-11 bg-pink-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-pink-700 transition-all"
            >
              <Plus size={14} /> Upload First Product
            </Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onDelete={handleDelete}
                  deletingId={deletingId}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-3 py-4">
                <button
                  onClick={() => setPage((p) => p - 1)}
                  disabled={page === 1}
                  title="Previous page"
                  aria-label="Previous page"
                  className="h-9 w-9 flex items-center justify-center rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="text-[10px] font-black uppercase tracking-widest text-neutral-500">
                  Page {page} of {totalPages}
                </span>
                <button
                  onClick={() => setPage((p) => p + 1)}
                  disabled={page === totalPages}
                  title="Next page"
                  aria-label="Next page"
                  className="h-9 w-9 flex items-center justify-center rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function ProductCard({ product, onDelete, deletingId }: {
  product: Product;
  onDelete: (id: string, name: string) => void;
  deletingId: string | null;
}) {
  const isDeleting = deletingId === product.id;
  const hasDiscount = product.discountPrice && product.discountPrice < product.price;

  return (
    <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden hover:shadow-md transition-all group">
      {/* Image */}
      <div className="aspect-square bg-neutral-50 overflow-hidden relative">
        {product.images.length > 0 ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Package size={32} className="text-neutral-200" />
          </div>
        )}
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {!product.isActive && (
            <span className="bg-neutral-900/70 text-white text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full">
              Draft
            </span>
          )}
          {hasDiscount && (
            <span className="bg-pink-600 text-white text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full">
              Sale
            </span>
          )}
        </div>
        {/* Role Badge */}
        <div className="absolute top-2 right-2">
          <span className={cn(
            "text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full",
            product.uploadedByRole === "OUTLET"
              ? "bg-blue-50 text-blue-600 border border-blue-100"
              : "bg-pink-50 text-pink-600 border border-pink-100"
          )}>
            {product.uploadedByRole}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-[9px] font-black uppercase tracking-widest text-neutral-400 mb-1">
          {product.category} {product.brand && `• ${product.brand}`}
        </p>
        <h3 className="text-sm font-black text-neutral-900 uppercase tracking-tight line-clamp-2 mb-2">
          {product.name}
        </h3>

        <div className="flex items-center gap-2 mb-3">
          <span className="text-base font-black text-pink-600">
            ৳{hasDiscount ? product.discountPrice : product.price}
          </span>
          {hasDiscount && (
            <span className="text-xs font-bold text-neutral-400 line-through">৳{product.price}</span>
          )}
        </div>

        <div className="flex items-center justify-between text-[9px] font-black uppercase tracking-widest text-neutral-400 mb-4">
          <span>Stock: {product.stock}</span>
          {product.stock === 0 && (
            <span className="flex items-center gap-1 text-red-500">
              <AlertTriangle size={10} /> Out
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Link
            href={`/admin/products/edit/${product.id}`}
            className="flex-1 flex items-center justify-center gap-1.5 h-9 bg-neutral-50 border border-neutral-200 rounded-xl text-neutral-700 hover:bg-neutral-100 text-[9px] font-black uppercase tracking-widest transition-all"
          >
            <Edit2 size={12} /> Edit
          </Link>
          <button
            onClick={() => onDelete(product.id, product.name)}
            disabled={isDeleting}
            className="h-9 w-9 flex items-center justify-center bg-red-50 border border-red-100 rounded-xl text-red-500 hover:bg-red-600 hover:text-white transition-all disabled:opacity-50"
          >
            {isDeleting ? <Loader2 size={12} className="animate-spin" /> : <Trash2 size={12} />}
          </button>
        </div>
      </div>
    </div>
  );
}

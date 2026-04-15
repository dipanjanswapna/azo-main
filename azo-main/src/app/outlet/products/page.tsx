"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { apiClient } from "@/lib/api-client";
import {
  Store, Plus, Search, Edit2, Trash2, Loader2, RefreshCw,
  Package, AlertTriangle, ChevronLeft, ChevronRight,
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
  createdAt: string;
}

interface ApiResponse {
  data: {
    products: Product[];
    pagination: { total: number; page: number; pages: number; limit: number };
  };
}

export default function OutletProductsPage() {
  const { toast } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      // Fetch only this outlet's products
      const res = await apiClient<{ data: Product[] }>("/api/products/me/my-products");
      const all = res.data;
      const filtered = search
        ? all.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
        : all;
      setTotal(filtered.length);
      setTotalPages(Math.max(1, Math.ceil(filtered.length / 12)));
      setProducts(filtered.slice((page - 1) * 12, page * 12));
    } catch {
      toast({ title: "Failed to load products", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, [page]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchProducts();
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}"?`)) return;
    setDeletingId(id);
    try {
      await apiClient(`/api/products/${id}`, { method: "DELETE" });
      toast({ title: "Deleted", description: `"${name}" removed.` });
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
            <div className="bg-primary p-2.5 rounded-xl shadow-lg shadow-primary/20">
              <Store size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-neutral-900">
                My <span className="text-primary">Products</span>
              </h1>
              <p className="text-[10px] font-black uppercase text-neutral-400 tracking-[0.2em]">
                {total} products in your catalog
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={fetchProducts}
              title="Refresh products"
              aria-label="Refresh products"
              className="h-11 px-4 bg-white border border-neutral-200 rounded-xl text-neutral-600 hover:bg-neutral-50 transition-all">
              <RefreshCw size={16} />
            </button>
            <Link href="/outlet/products/upload" id="outlet-add-product-btn"
              className="flex items-center gap-2 h-11 px-6 bg-primary text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
              <Plus size={16} /> Add Product
            </Link>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="max-w-7xl mx-auto mb-6">
        <form onSubmit={handleSearch} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-4 flex gap-3">
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input id="outlet-product-search" type="text" value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your products…"
              className="w-full pl-11 pr-4 h-11 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-semibold text-neutral-900 outline-none focus:border-primary transition-all" />
          </div>
          <button type="submit"
            className="h-11 px-6 bg-primary text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-primary/90 transition-all">
            Search
          </button>
        </form>
      </div>

      {/* Products */}
      <div className="max-w-7xl mx-auto">
        {loading ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 size={32} className="text-primary animate-spin" />
          </div>
        ) : products.length === 0 ? (
          <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-16 text-center">
            <Package size={48} className="text-neutral-200 mx-auto mb-4" />
            <p className="text-lg font-black uppercase tracking-tight text-neutral-400">No products yet</p>
            <p className="text-sm text-neutral-400 mt-2 mb-6">Start by uploading your first product</p>
            <Link href="/outlet/products/upload"
              className="inline-flex items-center gap-2 px-6 h-11 bg-primary text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-primary/90 transition-all">
              <Plus size={14} /> Upload First Product
            </Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-6">
              {products.map((product) => (
                <OutletProductCard key={product.id} product={product} onDelete={handleDelete} deletingId={deletingId} />
              ))}
            </div>
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-3 py-4">
                <button onClick={() => setPage((p) => p - 1)} disabled={page === 1}
                  title="Previous page"
                  aria-label="Previous page"
                  className="h-9 w-9 flex items-center justify-center rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed">
                  <ChevronLeft size={16} />
                </button>
                <span className="text-[10px] font-black uppercase tracking-widest text-neutral-500">
                  {page} / {totalPages}
                </span>
                <button onClick={() => setPage((p) => p + 1)} disabled={page === totalPages}
                  title="Next page"
                  aria-label="Next page"
                  className="h-9 w-9 flex items-center justify-center rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed">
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

function OutletProductCard({ product, onDelete, deletingId }: {
  product: Product;
  onDelete: (id: string, name: string) => void;
  deletingId: string | null;
}) {
  const isDeleting = deletingId === product.id;
  const hasDiscount = product.discountPrice && product.discountPrice < product.price;

  return (
    <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden hover:shadow-md transition-all group">
      <div className="aspect-square bg-neutral-50 overflow-hidden relative">
        {product.images.length > 0 ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={product.images[0]} alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Package size={32} className="text-neutral-200" />
          </div>
        )}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {!product.isActive && (
            <span className="bg-neutral-900/70 text-white text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full">Draft</span>
          )}
          {hasDiscount && (
            <span className="bg-primary text-white text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full">Sale</span>
          )}
        </div>
      </div>
      <div className="p-4">
        <p className="text-[9px] font-black uppercase tracking-widest text-neutral-400 mb-1">
          {product.category} {product.brand && `• ${product.brand}`}
        </p>
        <h3 className="text-sm font-black text-neutral-900 uppercase tracking-tight line-clamp-2 mb-2">{product.name}</h3>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-base font-black text-primary">৳{hasDiscount ? product.discountPrice : product.price}</span>
          {hasDiscount && <span className="text-xs font-bold text-neutral-400 line-through">৳{product.price}</span>}
        </div>
        <div className="flex items-center justify-between text-[9px] font-black uppercase tracking-widest text-neutral-400 mb-4">
          <span>Stock: {product.stock}</span>
          {product.stock === 0 && (
            <span className="flex items-center gap-1 text-red-500"><AlertTriangle size={10} /> Out</span>
          )}
        </div>
        <div className="flex gap-2">
          <Link href={`/outlet/products/edit/${product.id}`}
            className="flex-1 flex items-center justify-center gap-1.5 h-9 bg-neutral-50 border border-neutral-200 rounded-xl text-neutral-700 hover:bg-neutral-100 text-[9px] font-black uppercase tracking-widest transition-all">
            <Edit2 size={12} /> Edit
          </Link>
          <button onClick={() => onDelete(product.id, product.name)} disabled={isDeleting}
            title="Delete product"
            aria-label="Delete product"
            className="h-9 w-9 flex items-center justify-center bg-red-50 border border-red-100 rounded-xl text-red-500 hover:bg-red-600 hover:text-white transition-all disabled:opacity-50">
            {isDeleting ? <Loader2 size={12} className="animate-spin" /> : <Trash2 size={12} />}
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api-client";
import { uploadImage } from "@/lib/upload-client";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { Check, Loader2, Plus, Trash2, Upload, X } from "lucide-react";
import { toAbsoluteMediaUrl } from "@/lib/media-url";

interface SubCategory { id: string; name: string; slug: string; categoryId: string; }
interface Category { id: string; name: string; slug: string; motherCategoryId: string; subCategories: SubCategory[]; }
interface MotherCategory { id: string; name: string; slug: string; categories: Category[]; }

interface ProductApi {
  id: string;
  name: string;
  description?: string;
  categoryId?: string;
  subCategoryId?: string;
  brand?: string;
  sku?: string;
  unit?: string;
  tags?: string[];
  price: number;
  discountPrice?: number;
  stock: number;
  images: string[];
  isActive: boolean;
}

interface ProductForm {
  name: string;
  description: string;
  categoryId: string;
  subCategoryId: string;
  brand: string;
  sku: string;
  unit: string;
  tags: string[];
  price: string;
  discountPrice: string;
  stock: string;
  images: string[];
  isActive: boolean;
}

export function ProductEditForm({
  productId,
  mode,
}: {
  productId: string;
  mode: "admin" | "outlet";
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [categories, setCategories] = useState<MotherCategory[]>([]);
  const [motherId, setMotherId] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [form, setForm] = useState<ProductForm>({
    name: "",
    description: "",
    categoryId: "",
    subCategoryId: "",
    brand: "",
    sku: "",
    unit: "piece",
    tags: [],
    price: "",
    discountPrice: "",
    stock: "",
    images: [],
    isActive: true,
  });

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [catRes, prodRes] = await Promise.all([
          apiClient<{ data: MotherCategory[] }>("/api/categories/mother"),
          apiClient<{ data: ProductApi }>(`/api/products/${productId}`),
        ]);

        const tree = catRes.data || [];
        const p = prodRes.data;
        setCategories(tree);
        const mainCat = tree.flatMap((m) => m.categories).find((c) => c.id === p.categoryId);
        setMotherId(mainCat?.motherCategoryId || "");

        setForm({
          name: p.name || "",
          description: p.description || "",
          categoryId: p.categoryId || "",
          subCategoryId: p.subCategoryId || "",
          brand: p.brand || "",
          sku: p.sku || "",
          unit: p.unit || "piece",
          tags: p.tags || [],
          price: String(p.price ?? ""),
          discountPrice: p.discountPrice ? String(p.discountPrice) : "",
          stock: String(p.stock ?? 0),
          images: (p.images || []).map((url) => toAbsoluteMediaUrl(url)),
          isActive: p.isActive ?? true,
        });
      } catch (err: unknown) {
        toast({
          title: "Failed to load product",
          description: err instanceof Error ? err.message : "Unexpected error",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [productId]);

  const activeMother = useMemo(
    () => categories.find((m) => m.id === motherId),
    [categories, motherId]
  );
  const activeCategory = useMemo(
    () => activeMother?.categories.find((c) => c.id === form.categoryId),
    [activeMother, form.categoryId]
  );

  const update = <K extends keyof ProductForm>(field: K, value: ProductForm[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const addTag = () => {
    const t = tagInput.trim();
    if (!t) return;
    if (!form.tags.includes(t)) update("tags", [...form.tags, t]);
    setTagInput("");
  };

  const removeTag = (tag: string) => {
    update("tags", form.tags.filter((t) => t !== tag));
  };

  const uploadFiles = async (files?: FileList | null) => {
    if (!files?.length) return;
    setUploading(true);
    try {
      const urls = await Promise.all(
        Array.from(files).map(async (f) => {
          const r = await uploadImage(f);
          return r.data.url;
        })
      );
      update("images", [...form.images, ...urls].slice(0, 10));
    } catch {
      toast({ title: "Image upload failed", variant: "destructive" });
    } finally {
      setUploading(false);
    }
  };

  const save = async () => {
    if (!form.name.trim() || !form.categoryId || !form.price) {
      toast({ title: "Name, category and price are required", variant: "destructive" });
      return;
    }

    setSaving(true);
    try {
      await apiClient(`/api/products/${productId}`, {
        method: "PUT",
        body: JSON.stringify({
          name: form.name,
          description: form.description || undefined,
          categoryId: form.categoryId,
          subCategoryId: form.subCategoryId || undefined,
          brand: form.brand || undefined,
          sku: form.sku || undefined,
          unit: form.unit || undefined,
          tags: form.tags,
          price: Number(form.price),
          discountPrice: form.discountPrice ? Number(form.discountPrice) : undefined,
          stock: Number(form.stock || 0),
          images: form.images,
          isActive: form.isActive,
        }),
      });
      toast({ title: "Product updated successfully" });
      router.push(mode === "admin" ? "/admin/products" : "/outlet/products");
    } catch (err: unknown) {
      toast({
        title: "Update failed",
        description: err instanceof Error ? err.message : "Unexpected error",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center">
        <Loader2 size={32} className="animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-black uppercase tracking-tight">
            Edit Product
          </h1>
          <p className="text-xs text-neutral-500 font-bold uppercase tracking-wider">
            Update product details, images, tags and visibility
          </p>
        </div>

        <div className="bg-white border border-neutral-200 rounded-2xl p-6 md:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Field label="Product Name" required>
              <input value={form.name} onChange={(e) => update("name", e.target.value)} className="ed-input" />
            </Field>
            <Field label="Brand">
              <input value={form.brand} onChange={(e) => update("brand", e.target.value)} className="ed-input" />
            </Field>
            <Field label="Mother Category" required>
              <select
                value={motherId}
                onChange={(e) => {
                  setMotherId(e.target.value);
                  update("categoryId", "");
                  update("subCategoryId", "");
                }}
                className="ed-input"
              >
                <option value="">Select mother</option>
                {categories.map((m) => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
            </Field>
            <Field label="Category" required>
              <select
                value={form.categoryId}
                onChange={(e) => {
                  update("categoryId", e.target.value);
                  update("subCategoryId", "");
                }}
                className="ed-input"
                disabled={!motherId}
              >
                <option value="">Select category</option>
                {activeMother?.categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </Field>
            <Field label="Sub Category">
              <select
                value={form.subCategoryId}
                onChange={(e) => update("subCategoryId", e.target.value)}
                className="ed-input"
                disabled={!form.categoryId}
              >
                <option value="">Select sub category</option>
                {activeCategory?.subCategories.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </Field>
            <Field label="SKU">
              <input value={form.sku} onChange={(e) => update("sku", e.target.value)} className="ed-input" />
            </Field>
            <Field label="Price" required>
              <input type="number" min="0" value={form.price} onChange={(e) => update("price", e.target.value)} className="ed-input" />
            </Field>
            <Field label="Discount Price">
              <input type="number" min="0" value={form.discountPrice} onChange={(e) => update("discountPrice", e.target.value)} className="ed-input" />
            </Field>
            <Field label="Stock">
              <input type="number" min="0" value={form.stock} onChange={(e) => update("stock", e.target.value)} className="ed-input" />
            </Field>
            <Field label="Unit">
              <input value={form.unit} onChange={(e) => update("unit", e.target.value)} className="ed-input" />
            </Field>
          </div>

          <Field label="Description">
            <textarea
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              className="ed-input min-h-[100px]"
            />
          </Field>

          <Field label="Tags">
            <div className="flex gap-2">
              <input
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addTag();
                  }
                }}
                className="ed-input flex-1"
              />
              <button onClick={addTag} className="h-11 w-11 rounded-xl bg-primary text-white grid place-items-center">
                <Plus size={16} />
              </button>
            </div>
            {!!form.tags.length && (
              <div className="mt-2 flex flex-wrap gap-2">
                {form.tags.map((t) => (
                  <span key={t} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold inline-flex items-center gap-1">
                    {t}
                    <button onClick={() => removeTag(t)}><X size={12} /></button>
                  </span>
                ))}
              </div>
            )}
          </Field>

          <Field label="Images">
            <div className="flex items-center gap-3 mb-3">
              <label className="h-11 px-4 rounded-xl border bg-neutral-50 inline-flex items-center gap-2 cursor-pointer">
                <Upload size={14} /> Upload from gallery/computer
                <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => uploadFiles(e.target.files)} />
              </label>
              {uploading && <Loader2 className="animate-spin text-primary" size={16} />}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {form.images.map((url, i) => (
                <div key={`${url}-${i}`} className="relative aspect-square rounded-xl border overflow-hidden">
                  <img src={toAbsoluteMediaUrl(url)} alt={`Product ${i + 1}`} className="w-full h-full object-cover" />
                  <button
                    onClick={() => update("images", form.images.filter((_, idx) => idx !== i))}
                    className="absolute top-1 right-1 h-6 w-6 rounded-full bg-white/90 text-red-600 grid place-items-center"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>
          </Field>

          <div className="flex items-center justify-between rounded-xl border bg-neutral-50 p-4">
            <div>
              <p className="text-xs font-black uppercase tracking-wider">
                {form.isActive ? "Active" : "Draft"}
              </p>
              <p className="text-[11px] text-neutral-500">
                {form.isActive ? "Visible in shop" : "Hidden from customers"}
              </p>
            </div>
            <button
              onClick={() => update("isActive", !form.isActive)}
              className={cn("w-12 h-6 rounded-full relative transition-colors", form.isActive ? "bg-primary" : "bg-neutral-300")}
            >
              <span className={cn("absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all", form.isActive ? "left-[26px]" : "left-0.5")} />
            </button>
          </div>

          <div className="flex justify-end">
            <button
              onClick={save}
              disabled={saving}
              className="h-12 px-7 rounded-xl bg-primary text-white font-black text-xs uppercase tracking-widest inline-flex items-center gap-2 disabled:opacity-50"
            >
              {saving ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
              Save Changes
            </button>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .ed-input {
          width: 100%;
          height: 2.75rem;
          background: #f8fafc;
          border: 1px solid #e5e7eb;
          border-radius: 0.75rem;
          padding: 0.65rem 0.9rem;
          font-size: 0.875rem;
          font-weight: 600;
          color: #111827;
          outline: none;
        }
        .ed-input:focus {
          border-color: hsl(var(--primary));
          background: #fff;
        }
      `}</style>
    </div>
  );
}

function Field({
  label,
  children,
  required,
}: {
  label: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-[10px] font-black uppercase tracking-widest text-neutral-500 flex items-center gap-1 mb-1.5">
        {label}
        {required && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>
  );
}


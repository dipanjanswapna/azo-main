"use client";

import React, { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { apiClient } from "@/lib/api-client";
import { uploadImage } from "@/lib/upload-client";
import {
  Package, ChevronRight, ChevronLeft, Upload, X, Plus, Check, Loader2, ImagePlus, Tag, DollarSign, Info
} from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Types & Interfaces ──────────────────────────────────────────────────────
interface SubCategory { id: string; name: string; slug: string; }
interface Category { id: string; name: string; slug: string; subCategories: SubCategory[]; }
interface MotherCategory { id: string; name: string; slug: string; categories: Category[]; }

// Data contract representing form fields
interface ProductForm {
  name: string;
  description: string;
  categoryId: string; // Dynamic DB Id
  subCategoryId: string; // Dynamic DB Id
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

// ─── Configuration ────────────────────────────────────────────────────────────
// Multi-step form definitions and labels
const STEPS = [
  { id: 1, label: "Basic Info", icon: Info, description: "Name, category, brand" },
  { id: 2, label: "Pricing", icon: DollarSign, description: "Price, stock, SKU" },
  { id: 3, label: "Images", icon: ImagePlus, description: "Product photos" },
  { id: 4, label: "Tags & Details", icon: Tag, description: "Tags, description" },
  { id: 5, label: "Review", icon: Check, description: "Review & publish" },
];

const UNITS = ["piece", "kg", "gram", "liter", "ml", "meter", "box", "pack", "dozen", "set"];

export default function AdminProductUploadPage() {
  const router = useRouter();
  const { toast } = useToast();
  
  // Step indicator state
  const [step, setStep] = useState(1);
  // Loading indicators
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  // Input fields for complex arrays
  const [tagInput, setTagInput] = useState("");
  const [dragOver, setDragOver] = useState(false);

  // -- Dynamic Dropdown Content State --
  const [motherCategories, setMotherCategories] = useState<MotherCategory[]>([]);
  // Selectively track Mother category UI for deep child resolution
  const [selectedMotherId, setSelectedMotherId] = useState("");

  // Retrieve complete hierarchy data directly from database mapping API
  React.useEffect(() => {
    apiClient<{data: MotherCategory[]}>("/api/categories/mother")
      .then(res => setMotherCategories(res.data))
      .catch(console.error);
  }, []);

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

  // Reusable unified state mutation helper
  const update = (field: keyof ProductForm, value: ProductForm[keyof ProductForm]) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  // ─── Image Upload ───────────────────────────────────────────────────────────
  const handleFiles = useCallback(async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setIsUploading(true);
    try {
      const uploads = await Promise.all(
        Array.from(files).slice(0, 8 - form.images.length).map(async (file) => {
          const res = await uploadImage(file);
          return res.data.url;
        })
      );
      update("images", [...form.images, ...uploads]);
      toast({ title: `${uploads.length} image(s) uploaded!` });
    } catch {
      toast({ title: "Upload failed", description: "Check your connection", variant: "destructive" });
    } finally {
      setIsUploading(false);
    }
  }, [form.images, toast]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    handleFiles(e.dataTransfer.files);
  }, [handleFiles]);

  const removeImage = (idx: number) =>
    update("images", form.images.filter((_, i) => i !== idx));

  // ─── Tags ───────────────────────────────────────────────────────────────────
  const addTag = () => {
    const t = tagInput.trim();
    if (t && !form.tags.includes(t)) {
      update("tags", [...form.tags, t]);
    }
    setTagInput("");
  };

  const removeTag = (tag: string) =>
    update("tags", form.tags.filter((t) => t !== tag));

  // ─── Validation ─────────────────────────────────────────────────────────────
  const validateStep = (s: number) => {
    if (s === 1) return form.name.trim().length >= 2 && form.categoryId;
    if (s === 2) return form.price && parseFloat(form.price) >= 0 && form.stock !== "";
    if (s === 3) return form.images.length > 0;
    return true;
  };

  // ─── Submit ─────────────────────────────────────────────────────────────────
  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      await apiClient("/api/products", {
        method: "POST",
        body: JSON.stringify({
          name: form.name,
          description: form.description || undefined,
          categoryId: form.categoryId,
          subCategoryId: form.subCategoryId || undefined,
          brand: form.brand || undefined,
          sku: form.sku || undefined,
          unit: form.unit || undefined,
          tags: form.tags,
          price: parseFloat(form.price),
          discountPrice: form.discountPrice ? parseFloat(form.discountPrice) : undefined,
          stock: parseInt(form.stock),
          images: form.images,
          isActive: form.isActive,
        }),
      });

      toast({
        title: "🎉 Product Published!",
        description: `"${form.name}" is now live in the catalog.`,
      });
      router.push("/admin/products");
    } catch (err: unknown) {
      toast({
        title: "Failed to publish",
        description: err instanceof Error ? err.message : "Unexpected error",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const progress = ((step - 1) / (STEPS.length - 1)) * 100;

  return (
    <div className="min-h-screen bg-neutral-50 p-4 md:p-8">
      {/* Page Header */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-pink-600 p-2.5 rounded-xl shadow-lg shadow-pink-600/20">
            <Package size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-neutral-900">
              Upload <span className="text-pink-600">Product</span>
            </h1>
            <p className="text-[10px] font-black uppercase text-neutral-400 tracking-[0.2em]">
              Global Catalog • Admin Panel
            </p>
          </div>
        </div>
      </div>

      {/* Step Progress */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6">
          {/* Progress Bar */}
          <div className="relative mb-6">
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-neutral-100 mx-8" />
            <div
              className="absolute top-5 left-0 h-0.5 bg-pink-600 mx-8 transition-all duration-500"
              style={{ width: `calc(${progress}% - 4rem)` }}
            />
            <div className="relative flex justify-between">
              {STEPS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => s.id < step && setStep(s.id)}
                  className={cn(
                    "flex flex-col items-center gap-2 group",
                    s.id < step && "cursor-pointer"
                  )}
                >
                  <div
                    className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 font-black text-sm",
                      s.id < step
                        ? "bg-pink-600 border-pink-600 text-white scale-95"
                        : s.id === step
                        ? "bg-white border-pink-600 text-pink-600 shadow-lg shadow-pink-600/20 scale-110"
                        : "bg-white border-neutral-200 text-neutral-400"
                    )}
                  >
                    {s.id < step ? <Check size={16} /> : <s.icon size={16} />}
                  </div>
                  <span
                    className={cn(
                      "text-[9px] font-black uppercase tracking-widest hidden sm:block",
                      s.id === step ? "text-pink-600" : s.id < step ? "text-neutral-400" : "text-neutral-300"
                    )}
                  >
                    {s.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <p className="text-center text-[10px] font-black uppercase text-neutral-400 tracking-widest">
            Step {step} of {STEPS.length} — {STEPS[step - 1].description}
          </p>
        </div>
      </div>

      {/* Form Area */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
          {/* ── Step 1: Basic Info ── */}
          {step === 1 && (
            <StepSection title="Basic Information" icon={Info}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <FieldLabel required>Product Name</FieldLabel>
                  <input
                    id="product-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="e.g. Premium Wireless Earbuds Pro"
                    className="field-input"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:col-span-2">
                  <div>
                    <FieldLabel required>Mother Category</FieldLabel>
                    <select
                      value={selectedMotherId}
                      onChange={(e) => {
                        setSelectedMotherId(e.target.value);
                        update("categoryId", ""); update("subCategoryId", "");
                      }}
                      title="Select Mother Category"
                      aria-label="Select Mother Category"
                      className="field-input"
                    >
                      <option value="">Select Mother Category…</option>
                      {motherCategories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <FieldLabel required>Main Category</FieldLabel>
                    <select
                      value={form.categoryId}
                      onChange={(e) => { update("categoryId", e.target.value); update("subCategoryId", ""); }}
                      title="Select Main Category"
                      aria-label="Select Main Category"
                      className="field-input"
                      disabled={!selectedMotherId}
                    >
                      <option value="">Select Category…</option>
                      {motherCategories.find(c => c.id === selectedMotherId)?.categories.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <FieldLabel>Sub Category (Optional)</FieldLabel>
                    <select
                      value={form.subCategoryId}
                      onChange={(e) => update("subCategoryId", e.target.value)}
                      title="Select Sub Category"
                      aria-label="Select Sub Category"
                      className="field-input"
                      disabled={!form.categoryId}
                    >
                      <option value="">Select Sub Category…</option>
                      {motherCategories
                        .find(c => c.id === selectedMotherId)?.categories
                        .find(c => c.id === form.categoryId)?.subCategories
                        .map((sc) => (
                          <option key={sc.id} value={sc.id}>{sc.name}</option>
                        ))}
                    </select>
                  </div>
                </div>
                <div>
                  <FieldLabel>Brand</FieldLabel>
                  <input
                    id="product-brand"
                    type="text"
                    value={form.brand}
                    onChange={(e) => update("brand", e.target.value)}
                    placeholder="e.g. Sony, Samsung…"
                    className="field-input"
                  />
                </div>
              </div>
            </StepSection>
          )}

          {/* ── Step 2: Pricing ── */}
          {step === 2 && (
            <StepSection title="Pricing & Inventory" icon={DollarSign}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <FieldLabel required>Regular Price (৳)</FieldLabel>
                  <input
                    id="product-price"
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.price}
                    onChange={(e) => update("price", e.target.value)}
                    placeholder="0.00"
                    className="field-input"
                  />
                </div>
                <div>
                  <FieldLabel>Discount Price (৳)</FieldLabel>
                  <input
                    id="product-discount-price"
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.discountPrice}
                    onChange={(e) => update("discountPrice", e.target.value)}
                    placeholder="Optional sale price"
                    className="field-input"
                  />
                  {form.discountPrice && form.price && parseFloat(form.discountPrice) < parseFloat(form.price) && (
                    <p className="mt-1.5 text-[10px] font-bold text-emerald-600 uppercase tracking-widest">
                      {Math.round((1 - parseFloat(form.discountPrice) / parseFloat(form.price)) * 100)}% discount applied
                    </p>
                  )}
                </div>
                <div>
                  <FieldLabel required>Stock Quantity</FieldLabel>
                  <input
                    id="product-stock"
                    type="number"
                    min="0"
                    value={form.stock}
                    onChange={(e) => update("stock", e.target.value)}
                    placeholder="0"
                    className="field-input"
                  />
                </div>
                <div>
                  <FieldLabel>Unit</FieldLabel>
                  <select
                    id="product-unit"
                    value={form.unit}
                    onChange={(e) => update("unit", e.target.value)}
                    className="field-input"
                  >
                    {UNITS.map((u) => (
                      <option key={u} value={u}>{u}</option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <FieldLabel>SKU / Product Code</FieldLabel>
                  <input
                    id="product-sku"
                    type="text"
                    value={form.sku}
                    onChange={(e) => update("sku", e.target.value)}
                    placeholder="e.g. SKU-2024-001"
                    className="field-input"
                  />
                </div>
              </div>
            </StepSection>
          )}

          {/* ── Step 3: Images ── */}
          {step === 3 && (
            <StepSection title="Product Images" icon={ImagePlus}>
              <div
                onDrop={handleDrop}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                className={cn(
                  "border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 cursor-pointer mb-6",
                  dragOver ? "border-pink-600 bg-pink-50" : "border-neutral-200 hover:border-pink-400 hover:bg-pink-50/50"
                )}
                onClick={() => document.getElementById("image-file-input")?.click()}
              >
                <input
                  id="image-file-input"
                  type="file"
                  multiple
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFiles(e.target.files)}
                />
                {isUploading ? (
                  <div className="flex flex-col items-center gap-3">
                    <Loader2 size={32} className="text-pink-600 animate-spin" />
                    <p className="text-sm font-bold text-neutral-600">Uploading images…</p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-14 h-14 rounded-2xl bg-pink-50 border border-pink-100 flex items-center justify-center">
                      <Upload size={24} className="text-pink-600" />
                    </div>
                    <div>
                      <p className="text-sm font-black text-neutral-900 uppercase tracking-tight">
                        Drop images here or click to browse
                      </p>
                      <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mt-1">
                        PNG, JPG, WEBP • Max 8 images
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {form.images.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {form.images.map((url, i) => (
                    <div key={i} className="relative group aspect-square rounded-xl overflow-hidden border border-neutral-200 bg-neutral-50">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={url} alt={`Product ${i + 1}`} className="w-full h-full object-cover" />
                      {i === 0 && (
                        <div className="absolute top-1.5 left-1.5 bg-pink-600 text-white text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full">
                          Main
                        </div>
                      )}
                      <button
                        onClick={() => removeImage(i)}
                        className="absolute top-1.5 right-1.5 bg-white/90 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow hover:bg-red-50"
                      >
                        <X size={12} className="text-red-600" />
                      </button>
                    </div>
                  ))}
                  {form.images.length < 8 && (
                    <button
                      onClick={() => document.getElementById("image-file-input")?.click()}
                      className="aspect-square rounded-xl border-2 border-dashed border-neutral-200 hover:border-pink-400 flex items-center justify-center text-neutral-300 hover:text-pink-600 transition-all"
                    >
                      <Plus size={24} />
                    </button>
                  )}
                </div>
              )}
            </StepSection>
          )}

          {/* ── Step 4: Tags & Description ── */}
          {step === 4 && (
            <StepSection title="Tags & Description" icon={Tag}>
              <div className="space-y-6">
                <div>
                  <FieldLabel>Description</FieldLabel>
                  <textarea
                    id="product-description"
                    value={form.description}
                    onChange={(e) => update("description", e.target.value)}
                    rows={5}
                    placeholder="Describe your product in detail — features, specifications, use cases…"
                    className="field-input resize-none"
                  />
                </div>
                <div>
                  <FieldLabel>Tags</FieldLabel>
                  <div className="flex gap-2">
                    <input
                      id="product-tags-input"
                      type="text"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTag(); } }}
                      placeholder="Type tag and press Enter…"
                      className="field-input flex-1"
                    />
                    <button
                      onClick={addTag}
                      className="px-4 bg-pink-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-pink-700 transition-colors"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  {form.tags.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {form.tags.map((tag) => (
                        <span
                          key={tag}
                          className="flex items-center gap-1.5 bg-pink-50 border border-pink-100 text-pink-700 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full"
                        >
                          {tag}
                          <button onClick={() => removeTag(tag)}>
                            <X size={10} />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-3 p-4 bg-neutral-50 rounded-xl border border-neutral-200">
                  <button
                    id="product-active-toggle"
                    onClick={() => update("isActive", !form.isActive)}
                    className={cn(
                      "w-12 h-6 rounded-full transition-all duration-300 relative",
                      form.isActive ? "bg-pink-600" : "bg-neutral-300"
                    )}
                  >
                    <span
                      className={cn(
                        "absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all duration-300",
                        form.isActive ? "left-[26px]" : "left-0.5"
                      )}
                    />
                  </button>
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest text-neutral-900">
                      {form.isActive ? "Published" : "Draft"}
                    </p>
                    <p className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest">
                      {form.isActive ? "Visible to customers" : "Hidden from catalog"}
                    </p>
                  </div>
                </div>
              </div>
            </StepSection>
          )}

          {/* ── Step 5: Review ── */}
          {step === 5 && (
            <StepSection title="Review & Publish" icon={Check}>
              <div className="space-y-5">
                {/* Image preview */}
                {form.images.length > 0 && (
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-neutral-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={form.images[0]} alt="Main" className="w-full h-full object-cover" />
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <ReviewRow label="Product Name" value={form.name} />
                  <ReviewRow label="Mother ID" value={selectedMotherId || "—"} />
                  <ReviewRow label="Category ID" value={form.categoryId || "—"} />
                  <ReviewRow label="Sub Category" value={form.subCategoryId || "—"} />
                  <ReviewRow label="Brand" value={form.brand || "—"} />
                  <ReviewRow label="SKU" value={form.sku || "—"} />
                  <ReviewRow label="Price" value={`৳${form.price}`} highlight />
                  <ReviewRow
                    label="Discount Price"
                    value={form.discountPrice ? `৳${form.discountPrice}` : "—"}
                    highlight={!!form.discountPrice}
                  />
                  <ReviewRow label="Stock" value={`${form.stock} ${form.unit}`} />
                  <ReviewRow label="Images" value={`${form.images.length} uploaded`} />
                  <ReviewRow label="Status" value={form.isActive ? "Published" : "Draft"} />
                  <ReviewRow label="Tags" value={form.tags.length > 0 ? form.tags.join(", ") : "—"} />
                </div>

                {form.description && (
                  <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200">
                    <p className="text-[9px] font-black uppercase tracking-widest text-neutral-400 mb-2">Description</p>
                    <p className="text-sm text-neutral-600 leading-relaxed">{form.description}</p>
                  </div>
                )}
              </div>
            </StepSection>
          )}

          {/* Footer Navigation */}
          <div className="px-8 py-6 border-t border-neutral-100 bg-neutral-50/50 flex items-center justify-between gap-4">
            <button
              onClick={() => setStep((s) => s - 1)}
              disabled={step === 1}
              className="flex items-center gap-2 px-6 h-12 rounded-xl border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100 disabled:opacity-40 disabled:cursor-not-allowed font-black text-[10px] uppercase tracking-widest transition-all"
            >
              <ChevronLeft size={16} /> Back
            </button>

            <div className="text-[9px] font-black uppercase tracking-widest text-neutral-400">
              {step} / {STEPS.length}
            </div>

            {step < STEPS.length ? (
              <button
                id={`next-step-${step}`}
                onClick={() => setStep((s) => s + 1)}
                disabled={!validateStep(step)}
                className="flex items-center gap-2 px-6 h-12 rounded-xl bg-pink-600 text-white hover:bg-pink-700 disabled:opacity-40 disabled:cursor-not-allowed font-black text-[10px] uppercase tracking-widest transition-all shadow-lg shadow-pink-600/20"
              >
                Next <ChevronRight size={16} />
              </button>
            ) : (
              <button
                id="publish-product-btn"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex items-center gap-2 px-8 h-12 rounded-xl bg-pink-600 text-white hover:bg-pink-700 disabled:opacity-70 font-black text-[10px] uppercase tracking-widest transition-all shadow-lg shadow-pink-600/20"
              >
                {isSubmitting ? (
                  <><Loader2 size={16} className="animate-spin" /> Publishing…</>
                ) : (
                  <><Check size={16} /> Publish Product</>
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      <style jsx global>{`
        .field-input {
          width: 100%;
          padding: 0.75rem 1rem;
          background: #f9f9f9;
          border: 1.5px solid #e5e7eb;
          border-radius: 0.75rem;
          font-size: 0.875rem;
          font-weight: 600;
          color: #111827;
          transition: all 0.2s;
          outline: none;
          margin-top: 0.375rem;
        }
        .field-input:focus {
          border-color: #db2777;
          background: #fff;
          box-shadow: 0 0 0 3px rgba(219,39,119,0.08);
        }
        .field-input::placeholder {
          color: #9ca3af;
          font-weight: 400;
        }
      `}</style>
    </div>
  );
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
function StepSection({ title, icon: Icon, children }: { title: string; icon: React.ElementType; children: React.ReactNode }) {
  return (
    <div className="p-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-pink-50 border border-pink-100 flex items-center justify-center">
          <Icon size={20} className="text-pink-600" />
        </div>
        <div>
          <h2 className="text-lg font-black uppercase tracking-tight text-neutral-900">{title}</h2>
        </div>
      </div>
      {children}
    </div>
  );
}

function FieldLabel({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className="text-[10px] font-black uppercase tracking-widest text-neutral-500 flex items-center gap-1">
      {children}
      {required && <span className="text-pink-600">*</span>}
    </label>
  );
}

function ReviewRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200">
      <p className="text-[9px] font-black uppercase tracking-widest text-neutral-400 mb-1">{label}</p>
      <p className={cn("text-sm font-black", highlight ? "text-pink-600" : "text-neutral-900")}>{value}</p>
    </div>
  );
}

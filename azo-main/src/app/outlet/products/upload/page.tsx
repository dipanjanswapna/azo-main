"use client";

// ─── Imports ─────────────────────────────────────────────────────────────────
// React & hooks for managing UI state and lifecycle
import React, { useState, useCallback } from "react";
// Next.js router for navigation after successful submission
import { useRouter } from "next/navigation";
// Custom hooks for showing notifications (toasts)
import { useToast } from "@/hooks/use-toast";
// Utility services for making API calls and handling file uploads
import { apiClient } from "@/lib/api-client";
import { uploadImage } from "@/lib/upload-client";
// Lucide React icons for a beautiful and consistent UI
import {
  Package,
  ChevronRight,
  ChevronLeft,
  Upload,
  X,
  Plus,
  Check,
  Loader2,
  ImagePlus,
  Tag,
  DollarSign,
  Info,
} from "lucide-react";
// Utility for conditional CSS class merging (Tailwind-friendly)
import { cn } from "@/lib/utils";

// ─── Types & Interfaces ──────────────────────────────────────────────────────
// Define structured typings to ensure type safety for complex, multi-level category data.
interface SubCategory { id: string; name: string; slug: string; }
interface Category { id: string; name: string; slug: string; subCategories: SubCategory[]; }
interface MotherCategory { id: string; name: string; slug: string; categories: Category[]; }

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

// Contains configurations defining the different steps of the product upload form
const STEPS = [
  { id: 1, label: "Basic Info", icon: Info, description: "Name, category, brand" },
  { id: 2, label: "Pricing", icon: DollarSign, description: "Price, stock, SKU" },
  { id: 3, label: "Images", icon: ImagePlus, description: "Product photos" },
  { id: 4, label: "Tags & Details", icon: Tag, description: "Tags, description" },
  { id: 5, label: "Review", icon: Check, description: "Review & publish" },
];

const UNITS = ["piece", "kg", "gram", "liter", "ml", "meter", "box", "pack", "dozen", "set"];

export default function OutletProductUploadPage() {
  const router = useRouter();
  const { toast } = useToast();
  
  // -- Local Application States --
  // Tracks the current active step in the multi-step form process
  const [step, setStep] = useState(1);
  // UI indicators for uploading background actions
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  // Input fields for adding arrays of tags
  const [tagInput, setTagInput] = useState("");
  // Drag and drop UI indicator state
  const [dragOver, setDragOver] = useState(false);

  // -- Dynamic Data States --
  // Contains the hierarchical data fetched from backend for categories
  const [motherCategories, setMotherCategories] = useState<MotherCategory[]>([]);
  // Store the active Mother category ID to dynamically filter sub-categories
  const [selectedMotherId, setSelectedMotherId] = useState("");

  // Fetches initial Mother Category data from the API on component mount
  React.useEffect(() => {
    apiClient<{data: MotherCategory[]}>("/api/categories/mother")
      .then(res => setMotherCategories(res.data))
      .catch(console.error);
  }, []);

  // Detailed storage state for all form entries
  const [form, setForm] = useState<ProductForm>({
    name: "", description: "", categoryId: "", subCategoryId: "", brand: "",
    sku: "", unit: "piece", tags: [], price: "",
    discountPrice: "", stock: "", images: [], isActive: true,
  });

  // Helper to update specific fields of the product form securely
  const update = (field: keyof ProductForm, value: ProductForm[keyof ProductForm]) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  // ─── Event Handlers: Images ─────────────────────────────────────────────────
  // Processes uploaded files through a third-party or local storage upload service
  // Limits total images up to 8 max items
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
      toast({ title: "Upload failed", variant: "destructive" });
    } finally {
      setIsUploading(false);
    }
  }, [form.images, toast]);

  // Handle Drag & Drop UX for Image upload capability
  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    handleFiles(e.dataTransfer.files);
  }, [handleFiles]);

  const removeImage = (idx: number) =>
    update("images", form.images.filter((_, i) => i !== idx));

  // ─── Event Handlers: Tags ───────────────────────────────────────────────────
  // Automatically attaches valid tags avoiding duplicates
  const addTag = () => {
    const t = tagInput.trim();
    if (t && !form.tags.includes(t)) update("tags", [...form.tags, t]);
    setTagInput("");
  };

  const removeTag = (tag: string) =>
    update("tags", form.tags.filter((t) => t !== tag));

  // ─── Validation & Submission ────────────────────────────────────────────────
  // Guards user navigation into subsequent steps dynamically ensuring all required inputs hold values
  const validateStep = (s: number) => {
    if (s === 1) return form.name.trim().length >= 2 && form.categoryId;
    if (s === 2) return form.price && parseFloat(form.price) >= 0 && form.stock !== "";
    if (s === 3) return form.images.length > 0;
    return true;
  };

  // POST API request mapping UI form data to backend payload models and constraints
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
          // Backend optionally maps these properties
          discountPrice: form.discountPrice ? parseFloat(form.discountPrice) : undefined,
          stock: parseInt(form.stock),
          images: form.images,
          isActive: form.isActive,
        }),
      });

      toast({ title: "🎉 Product Submitted!", description: `"${form.name}" is now in your catalog.` });
      router.push("/outlet/products");
    } catch (err: unknown) {
      toast({
        title: "Submission failed",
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
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-primary p-2.5 rounded-xl shadow-lg shadow-primary/20">
            <Package size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-neutral-900">
              Upload <span className="text-primary">Product</span>
            </h1>
            <p className="text-[10px] font-black uppercase text-neutral-400 tracking-[0.2em]">
              Outlet Portal • My Catalog
            </p>
          </div>
        </div>
      </div>

      {/* Step Progress */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6">
          <div className="relative mb-6">
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-neutral-100 mx-8" />
            <div
              className="absolute top-5 left-0 h-0.5 bg-primary mx-8 transition-all duration-500"
              style={{ width: `calc(${progress}% - 4rem)` }}
            />
            <div className="relative flex justify-between">
              {STEPS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => s.id < step && setStep(s.id)}
                  className={cn("flex flex-col items-center gap-2 group", s.id < step && "cursor-pointer")}
                >
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 font-black text-sm",
                    s.id < step ? "bg-primary border-primary text-white scale-95"
                      : s.id === step ? "bg-white border-primary text-primary shadow-lg shadow-primary/20 scale-110"
                      : "bg-white border-neutral-200 text-neutral-400"
                  )}>
                    {s.id < step ? <Check size={16} /> : <s.icon size={16} />}
                  </div>
                  <span className={cn(
                    "text-[9px] font-black uppercase tracking-widest hidden sm:block",
                    s.id === step ? "text-primary" : s.id < step ? "text-neutral-400" : "text-neutral-300"
                  )}>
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

      {/* Form */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
          {/* Step 1 */}
          {step === 1 && (
            <div className="p-8">
              <SectionHeader title="Basic Information" icon={Info} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <Label required>Product Name</Label>
                  <input id="outlet-product-name" type="text" value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="e.g. Fresh Organic Honey 500ml"
                    className="ot-input" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:col-span-2">
                  <div>
                    <Label required>Mother Category</Label>
                    <select
                      value={selectedMotherId}
                      onChange={(e) => {
                        setSelectedMotherId(e.target.value);
                        update("categoryId", ""); update("subCategoryId", "");
                      }}
                      title="Select Mother Category"
                      aria-label="Select Mother Category"
                      className="ot-input"
                    >
                      <option value="">Select Mother Category…</option>
                      {motherCategories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <Label required>Main Category</Label>
                    <select
                      value={form.categoryId}
                      onChange={(e) => { update("categoryId", e.target.value); update("subCategoryId", ""); }}
                      title="Select Main Category"
                      aria-label="Select Main Category"
                      className="ot-input"
                      disabled={!selectedMotherId}
                    >
                      <option value="">Select Category…</option>
                      {motherCategories.find(c => c.id === selectedMotherId)?.categories.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <Label>Sub Category (Optional)</Label>
                    <select
                      value={form.subCategoryId}
                      onChange={(e) => update("subCategoryId", e.target.value)}
                      title="Select Sub Category"
                      aria-label="Select Sub Category"
                      className="ot-input"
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
                  <Label>Brand</Label>
                  <input id="outlet-product-brand" type="text" value={form.brand}
                    onChange={(e) => update("brand", e.target.value)}
                    placeholder="Your brand or leave blank"
                    className="ot-input" />
                </div>
              </div>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div className="p-8">
              <SectionHeader title="Pricing & Inventory" icon={DollarSign} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label required>Regular Price (৳)</Label>
                  <input id="outlet-price" type="number" min="0" step="0.01" value={form.price}
                    onChange={(e) => update("price", e.target.value)} placeholder="0.00" className="ot-input" />
                </div>
                <div>
                  <Label>Discount Price (৳)</Label>
                  <input id="outlet-discount-price" type="number" min="0" step="0.01" value={form.discountPrice}
                    onChange={(e) => update("discountPrice", e.target.value)} placeholder="Optional" className="ot-input" />
                  {form.discountPrice && form.price && parseFloat(form.discountPrice) < parseFloat(form.price) && (
                    <p className="mt-1.5 text-[10px] font-bold text-emerald-600 uppercase tracking-widest">
                      {Math.round((1 - parseFloat(form.discountPrice) / parseFloat(form.price)) * 100)}% off
                    </p>
                  )}
                </div>
                <div>
                  <Label required>Stock Quantity</Label>
                  <input id="outlet-stock" type="number" min="0" value={form.stock}
                    onChange={(e) => update("stock", e.target.value)} placeholder="0" className="ot-input" />
                </div>
                <div>
                  <Label>Unit</Label>
                  <select id="outlet-unit" value={form.unit}
                    title="Select unit"
                    aria-label="Select unit"
                    onChange={(e) => update("unit", e.target.value)} className="ot-input">
                    {UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <Label>SKU / Product Code</Label>
                  <input id="outlet-sku" type="text" value={form.sku}
                    onChange={(e) => update("sku", e.target.value)} placeholder="e.g. OT-001" className="ot-input" />
                </div>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div className="p-8">
              <SectionHeader title="Product Images" icon={ImagePlus} />
              <div
                onDrop={handleDrop}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onClick={() => document.getElementById("outlet-image-input")?.click()}
                className={cn(
                  "border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer mb-6",
                  dragOver ? "border-primary bg-primary/5" : "border-neutral-200 hover:border-primary/50 hover:bg-primary/5"
                )}
              >
                <input id="outlet-image-input" type="file" multiple accept="image/*"
                  aria-label="Upload product images"
                  className="hidden"
                  onChange={(e) => handleFiles(e.target.files)} />
                {isUploading ? (
                  <div className="flex flex-col items-center gap-3">
                    <Loader2 size={32} className="text-primary animate-spin" />
                    <p className="text-sm font-bold text-neutral-600">Uploading…</p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                      <Upload size={24} className="text-primary" />
                    </div>
                    <p className="text-sm font-black text-neutral-900 uppercase tracking-tight">
                      Drop images here or click to browse
                    </p>
                    <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                      PNG, JPG, WEBP • Max 8 images
                    </p>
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
                        <div className="absolute top-1.5 left-1.5 bg-primary text-white text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full">Main</div>
                      )}
                      <button onClick={() => removeImage(i)}
                        aria-label="Remove image"
                        title="Remove image"
                        className="absolute top-1.5 right-1.5 bg-white/90 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow">
                        <X size={12} className="text-red-600" />
                      </button>
                    </div>
                  ))}
                  {form.images.length < 8 && (
                    <button onClick={() => document.getElementById("outlet-image-input")?.click()}
                      aria-label="Add more images"
                      title="Add more images"
                      className="aspect-square rounded-xl border-2 border-dashed border-neutral-200 hover:border-primary flex items-center justify-center text-neutral-300 hover:text-primary transition-all">
                      <Plus size={24} />
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Step 4 */}
          {step === 4 && (
            <div className="p-8">
              <SectionHeader title="Tags & Description" icon={Tag} />
              <div className="space-y-6">
                <div>
                  <Label>Description</Label>
                  <textarea id="outlet-description" value={form.description}
                    onChange={(e) => update("description", e.target.value)}
                    rows={5} placeholder="Describe your product…" className="ot-input resize-none" />
                </div>
                <div>
                  <Label>Tags</Label>
                  <div className="flex gap-2">
                    <input id="outlet-tags" type="text" value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTag(); } }}
                      placeholder="Type and press Enter…" className="ot-input flex-1" />
                    <button onClick={addTag}
                      aria-label="Add tag"
                      title="Add tag"
                      className="px-4 bg-primary text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-primary/90 transition-colors">
                      <Plus size={16} />
                    </button>
                  </div>
                  {form.tags.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {form.tags.map((tag) => (
                        <span key={tag}
                          className="flex items-center gap-1.5 bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full">
                          {tag}
                          <button onClick={() => removeTag(tag)} aria-label={`Remove tag ${tag}`} title={`Remove tag ${tag}`}><X size={10} /></button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-3 p-4 bg-neutral-50 rounded-xl border border-neutral-200">
                  <button id="outlet-active-toggle" onClick={() => update("isActive", !form.isActive)}
                    aria-label="Toggle product visibility"
                    title="Toggle product visibility"
                    className={cn("w-12 h-6 rounded-full transition-all duration-300 relative",
                      form.isActive ? "bg-primary" : "bg-neutral-300")}>
                    <span className={cn("absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all duration-300",
                      form.isActive ? "left-[26px]" : "left-0.5")} />
                  </button>
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest text-neutral-900">
                      {form.isActive ? "Active" : "Draft"}
                    </p>
                    <p className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest">
                      {form.isActive ? "Visible in catalog" : "Hidden from customers"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5 */}
          {step === 5 && (
            <div className="p-8">
              <SectionHeader title="Review & Submit" icon={Check} />
              <div className="space-y-5">
                {form.images.length > 0 && (
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-neutral-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={form.images[0]} alt="Main" className="w-full h-full object-cover" />
                  </div>
                )}
                <div className="grid grid-cols-2 sm:grid-cols-2 gap-4">
                  {[
                    ["Name", form.name],
                    ["Mother ID", selectedMotherId || "—"],
                    ["Category ID", form.categoryId || "—"],
                    ["Sub Category", form.subCategoryId || "—"],
                    ["Brand", form.brand || "—"],
                    ["SKU", form.sku || "—"],
                    ["Price", `৳${form.price}`],
                    ["Discount", form.discountPrice ? `৳${form.discountPrice}` : "—"],
                    ["Stock", `${form.stock} ${form.unit}`],
                    ["Images", `${form.images.length} uploaded`],
                    ["Status", form.isActive ? "Active" : "Draft"],
                    ["Tags", form.tags.join(", ") || "—"],
                  ].map(([label, value]) => (
                    <div key={label as string} className="p-4 bg-neutral-50 rounded-xl border border-neutral-200">
                      <p className="text-[9px] font-black uppercase tracking-widest text-neutral-400 mb-1">{label}</p>
                      <p className="text-sm font-black text-neutral-900">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="px-8 py-6 border-t border-neutral-100 bg-neutral-50/50 flex items-center justify-between gap-4">
            <button onClick={() => setStep((s) => s - 1)} disabled={step === 1}
              className="flex items-center gap-2 px-6 h-12 rounded-xl border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100 disabled:opacity-40 disabled:cursor-not-allowed font-black text-[10px] uppercase tracking-widest transition-all">
              <ChevronLeft size={16} /> Back
            </button>
            <div className="text-[9px] font-black uppercase tracking-widest text-neutral-400">{step} / {STEPS.length}</div>
            {step < STEPS.length ? (
              <button id={`outlet-next-step-${step}`} onClick={() => setStep((s) => s + 1)} disabled={!validateStep(step)}
                className="flex items-center gap-2 px-6 h-12 rounded-xl bg-primary text-white hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed font-black text-[10px] uppercase tracking-widest transition-all shadow-lg shadow-primary/20">
                Next <ChevronRight size={16} />
              </button>
            ) : (
              <button id="outlet-submit-product-btn" onClick={handleSubmit} disabled={isSubmitting}
                className="flex items-center gap-2 px-8 h-12 rounded-xl bg-primary text-white hover:bg-primary/90 disabled:opacity-70 font-black text-[10px] uppercase tracking-widest transition-all shadow-lg shadow-primary/20">
                {isSubmitting ? <><Loader2 size={16} className="animate-spin" /> Submitting…</> : <><Check size={16} /> Submit Product</>}
              </button>
            )}
          </div>
        </div>
      </div>

      <style jsx global>{`
        .ot-input {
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
        .ot-input:focus {
          border-color: hsl(var(--primary));
          background: #fff;
          box-shadow: 0 0 0 3px hsl(var(--primary) / 0.08);
        }
        .ot-input::placeholder { color: #9ca3af; font-weight: 400; }
      `}</style>
    </div>
  );
}

function SectionHeader({ title, icon: Icon }: { title: string; icon: React.ElementType }) {
  return (
    <div className="flex items-center gap-3 mb-8">
      <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
        <Icon size={20} className="text-primary" />
      </div>
      <h2 className="text-lg font-black uppercase tracking-tight text-neutral-900">{title}</h2>
    </div>
  );
}

function Label({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className="text-[10px] font-black uppercase tracking-widest text-neutral-500 flex items-center gap-1">
      {children}
      {required && <span className="text-red-500">*</span>}
    </label>
  );
}

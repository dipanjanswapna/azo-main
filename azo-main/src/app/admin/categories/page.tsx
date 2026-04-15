"use client";

import React, { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { apiClient } from "@/lib/api-client";
import { Plus, FolderTree, Trash2, Loader2, Save, ImagePlus, X, Edit2 } from "lucide-react";
import { uploadImage } from "@/lib/upload-client";
import { cn } from "@/lib/utils";

interface MotherCategory {
  id: string;
  name: string;
  slug: string;
  image?: string;
  bannerImage?: string;
  description?: string;
  colorHex?: string;
  categories: Category[];
}

interface Category {
  id: string;
  name: string;
  slug: string;
  motherCategoryId: string;
  subCategories: SubCategory[];
}

interface SubCategory {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
}

export default function AdminCategoriesCMS() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [motherCategories, setMotherCategories] = useState<MotherCategory[]>([]);
  
  // Forms state
  const [mName, setMName] = useState("");
  const [mSlug, setMSlug] = useState("");
  const [mColor, setMColor] = useState("#6366f1");
  const [mDescription, setMDescription] = useState("");
  const [mImage, setMImage] = useState("");
  const [mBannerImage, setMBannerImage] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [isUploadingBanner, setIsUploadingBanner] = useState(false);
  const [editingMotherId, setEditingMotherId] = useState<string | null>(null);

  // New Child category state
  const [activeMotherId, setActiveMotherId] = useState<string | null>(null);
  const [catName, setCatName] = useState("");
  const [catSlug, setCatSlug] = useState("");
  const [catImage, setCatImage] = useState("");

  // Sub category state
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [subName, setSubName] = useState("");
  const [subSlug, setSubSlug] = useState("");
  const [subImage, setSubImage] = useState("");

  useEffect(() => { fetchCategories(); }, []);

  const fetchCategories = async () => {
    try {
      const res = await apiClient<{ data: MotherCategory[] }>("/api/categories/mother");
      setMotherCategories(res.data);
    } catch {
      toast({ title: "Failed to load hierarchy", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  // Generate slug
  const generateSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, isBanner = false) => {
    if (!e.target.files?.[0]) return;
    isBanner ? setIsUploadingBanner(true) : setIsUploading(true);
    try {
      const res = await uploadImage(e.target.files[0]);
      isBanner ? setMBannerImage(res.data.url) : setMImage(res.data.url);
      toast({ title: isBanner ? "Banner uploaded" : "Icon uploaded" });
    } catch {
      toast({ title: "Upload failed", variant: "destructive" });
    } finally {
      isBanner ? setIsUploadingBanner(false) : setIsUploading(false);
    }
  };

  const handleCatImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.[0]) return;
    setIsUploading(true);
    try {
      const res = await uploadImage(e.target.files[0]);
      setCatImage(res.data.url);
      toast({ title: "Category Image uploaded" });
    } catch {
      toast({ title: "Upload failed", variant: "destructive" });
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.[0]) return;
    setIsUploading(true);
    try {
      const res = await uploadImage(e.target.files[0]);
      setSubImage(res.data.url);
      toast({ title: "Sub Category Image uploaded" });
    } catch {
      toast({ title: "Upload failed", variant: "destructive" });
    } finally {
      setIsUploading(false);
    }
  };

  const createMotherCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mName || !mSlug) return;
    try {
      if (editingMotherId) {
        await apiClient(`/api/categories/mother/${editingMotherId}`, {
          method: "PUT",
          body: JSON.stringify({
            name: mName,
            slug: mSlug,
            description: mDescription || undefined,
            colorHex: mColor,
            image: mImage || undefined,
            bannerImage: mBannerImage || undefined,
          }),
        });
        toast({ title: "Mother Category Updated" });
      } else {
        await apiClient("/api/categories/mother", {
          method: "POST",
          body: JSON.stringify({
            name: mName,
            slug: mSlug,
            description: mDescription || undefined,
            colorHex: mColor,
            image: mImage || undefined,
            bannerImage: mBannerImage || undefined,
          }),
        });
        toast({ title: "Mother Category Created" });
      }
      setMName(""); setMSlug(""); setMDescription(""); setMImage(""); setMBannerImage(""); setEditingMotherId(null);
      fetchCategories();
    } catch (err: any) {
      toast({ title: "Creation Failed", description: err.message, variant: "destructive" });
    }
  };

  const startEditMother = (mother: MotherCategory) => {
    setEditingMotherId(mother.id);
    setMName(mother.name || "");
    setMSlug(mother.slug || "");
    setMDescription(mother.description || "");
    setMColor(mother.colorHex || "#6366f1");
    setMImage(mother.image || "");
    setMBannerImage(mother.bannerImage || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const createCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName || !catSlug || !activeMotherId) return;
    try {
      await apiClient("/api/categories/main", {
        method: "POST",
        body: JSON.stringify({ name: catName, slug: catSlug, motherCategoryId: activeMotherId, image: catImage || undefined })
      });
      toast({ title: "Category Created" });
      setCatName(""); setCatSlug(""); setCatImage(""); setActiveMotherId(null);
      fetchCategories();
    } catch (err: any) {
      toast({ title: "Failed", description: err.message, variant: "destructive" });
    }
  };

  const createSubCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subName || !subSlug || !activeCategoryId) return;
    try {
      await apiClient("/api/categories/sub", {
        method: "POST",
        body: JSON.stringify({ name: subName, slug: subSlug, categoryId: activeCategoryId, image: subImage || undefined })
      });
      toast({ title: "Sub Category Created" });
      setSubName(""); setSubSlug(""); setSubImage(""); setActiveCategoryId(null);
      fetchCategories();
    } catch (err: any) {
      toast({ title: "Failed", description: err.message, variant: "destructive" });
    }
  };

  const deleteEntity = async (type: "mother" | "main" | "sub", id: string) => {
    if (!confirm("Are you sure? This will delete all related child data forever!")) return;
    try {
      await apiClient(`/api/categories/${type}/${id}`, { method: "DELETE" });
      toast({ title: "Deleted Successfully" });
      fetchCategories();
    } catch {
      toast({ title: "Delete Failed", variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-3 rounded-2xl shadow-lg shadow-indigo-600/20 text-white">
            <FolderTree size={28} />
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tight text-slate-900">Dynamic Hierarchy</h1>
            <p className="text-slate-500 font-medium">Manage Mother Categories, Sub-categories like Daraz/Alibaba</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Create section */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <h2 className="text-lg font-bold mb-4 text-slate-800">
                {editingMotherId ? "Edit Mother Category" : "Add Mother Category"}
              </h2>
              <form onSubmit={createMotherCategory} className="space-y-4">
                <div>
                  <label htmlFor="m-name" className="text-xs font-bold text-slate-500 mb-1 block">Name</label>
                  <input id="m-name" type="text" value={mName} onChange={(e) => {
                    setMName(e.target.value);
                    setMSlug(generateSlug(e.target.value));
                  }} title="Mother category name" aria-label="Mother category name" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-indigo-600" placeholder="e.g. Health & Beauty" />
                </div>
                <div>
                  <label htmlFor="m-slug" className="text-xs font-bold text-slate-500 mb-1 block">Slug</label>
                  <input id="m-slug" type="text" value={mSlug} onChange={(e) => setMSlug(e.target.value)} 
                    title="Mother category slug" aria-label="Mother category slug" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-indigo-600" />
                </div>
                <div>
                  <label htmlFor="m-description" className="text-xs font-bold text-slate-500 mb-1 block">Description (Category Landing Page)</label>
                  <textarea
                    id="m-description"
                    value={mDescription}
                    onChange={(e) => setMDescription(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-indigo-600 min-h-[88px]"
                    placeholder="This text will appear on auto-generated category page"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="m-color" className="text-xs font-bold text-slate-500 mb-1 block">Theme Color</label>
                    <input id="m-color" type="color" value={mColor} onChange={(e) => setMColor(e.target.value)} 
                      title="Theme color picker" aria-label="Theme color" className="w-full h-10 rounded-lg cursor-pointer" />
                  </div>
                  <div>
                    <label htmlFor="mother-img" className="text-xs font-bold text-slate-500 mb-1 block">Icon Image</label>
                    {mImage ? (
                      <div className="relative w-10 h-10 rounded-lg border overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={mImage} alt="icon" className="w-full h-full object-cover" />
                        <button type="button" onClick={() => setMImage("")} title="Remove image" aria-label="Remove image" className="absolute top-0 right-0 bg-red-500 text-white rounded-bl-lg text-[8px] p-0.5"><X size={10}/></button>
                      </div>
                    ) : (
                      <button type="button" onClick={() => document.getElementById('mother-img')?.click()}
                        title="Upload Icon" aria-label="Upload Icon" className="w-full h-10 rounded-xl border border-dashed border-slate-300 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:border-indigo-600 transition-colors">
                        {isUploading ? <Loader2 size={16} className="animate-spin" /> : <ImagePlus size={16} />}
                      </button>
                    )}
                    <input id="mother-img" type="file" accept="image/*" className="hidden" aria-label="Upload Icon input" onChange={(e) => handleImageUpload(e)} />
                  </div>
                </div>
                <div>
                  <label htmlFor="mother-banner" className="text-xs font-bold text-slate-500 mb-1 block">Banner Image (For Home Page)</label>
                  {mBannerImage ? (
                    <div className="relative w-full h-24 rounded-lg border overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={mBannerImage} alt="banner" className="w-full h-full object-cover" />
                      <button type="button" onClick={() => setMBannerImage("")} title="Remove Banner image" aria-label="Remove Banner image" className="absolute top-0 right-0 bg-red-500 text-white rounded-bl-lg text-[8px] p-1"><X size={12}/></button>
                    </div>
                  ) : (
                    <button type="button" onClick={() => document.getElementById('mother-banner')?.click()}
                      title="Upload Banner" aria-label="Upload Banner" className="w-full h-20 rounded-xl border border-dashed border-slate-300 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:border-indigo-600 transition-colors">
                      {isUploadingBanner ? <Loader2 size={16} className="animate-spin" /> : <> <ImagePlus size={16} className="mr-2" /> Upload Banner </>}
                    </button>
                  )}
                  <input id="mother-banner" type="file" accept="image/*" className="hidden" aria-label="Upload Banner input" onChange={(e) => handleImageUpload(e, true)} />
                </div>
                <button type="submit" disabled={!mName || !mSlug}
                  className="w-full bg-indigo-600 text-white font-bold text-sm py-3 rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-50">
                  {editingMotherId ? "Update Mother Category" : "Save Mother Category"}
                </button>
                {editingMotherId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingMotherId(null);
                      setMName(""); setMSlug(""); setMDescription(""); setMImage(""); setMBannerImage("");
                    }}
                    className="w-full bg-slate-200 text-slate-700 font-bold text-sm py-3 rounded-xl hover:bg-slate-300 transition-colors"
                  >
                    Cancel Edit
                  </button>
                )}
              </form>
            </div>

            {/* Sub Category Form */}
            {activeMotherId && (
              <div className="bg-indigo-50 p-6 rounded-3xl border border-indigo-100 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-bold text-indigo-900">Add Child Category</h2>
                  <button onClick={() => setActiveMotherId(null)} title="Close child category form" aria-label="Close" className="text-slate-400 hover:text-red-500"><X size={16}/></button>
                </div>
                <form onSubmit={createCategory} className="space-y-4">
                  <div>
                    <label htmlFor="cat-name" className="text-xs font-bold text-indigo-800 mb-1 block">Category Name</label>
                    <input id="cat-name" type="text" value={catName} onChange={(e) => {
                      setCatName(e.target.value); setCatSlug(generateSlug(e.target.value));
                    }} title="Child category name" aria-label="Child category name" className="w-full bg-white border border-indigo-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-indigo-600" placeholder="e.g. Skincare" />
                  </div>
                  <div>
                    <label htmlFor="cat-slug" className="text-xs font-bold text-indigo-800 mb-1 block">Slug URL</label>
                    <input id="cat-slug" type="text" value={catSlug} onChange={(e) => setCatSlug(e.target.value)} 
                      title="Child category slug" aria-label="Child category slug" className="w-full bg-white border border-indigo-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-indigo-600" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-indigo-800 mb-1 block">Category Image</label>
                    {catImage ? (
                      <div className="relative w-16 h-16 rounded-lg border overflow-hidden">
                        <img src={catImage} alt="cat-icon" className="w-full h-full object-cover" />
                        <button type="button" onClick={() => setCatImage("")} aria-label="Remove image" className="absolute top-0 right-0 bg-red-500 text-white p-0.5"><X size={10}/></button>
                      </div>
                    ) : (
                      <label className="w-full h-12 flex items-center justify-center border border-dashed border-indigo-300 rounded-xl cursor-pointer text-indigo-500 hover:text-indigo-700 hover:border-indigo-600">
                        {isUploading ? <Loader2 size={16} className="animate-spin" /> : <ImagePlus size={16} className="mr-2" />} Upload Image
                        <input type="file" accept="image/*" className="hidden" onChange={handleCatImageUpload} />
                      </label>
                    )}
                  </div>
                  <button type="submit" disabled={!catName || !catSlug}
                    className="w-full bg-indigo-900 text-white font-bold text-sm py-3 rounded-xl hover:bg-slate-800 transition-colors disabled:opacity-50 mb-2">
                    Create Child Category
                  </button>
                </form>
              </div>
            )}

            {/* Deep Sub Category Form */}
            {activeCategoryId && (
              <div className="bg-sky-50 p-6 rounded-3xl border border-sky-100 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-bold text-sky-900">Add Deep Sub Category</h2>
                  <button onClick={() => setActiveCategoryId(null)} title="Close sub category form" aria-label="Close" className="text-slate-400 hover:text-red-500"><X size={16}/></button>
                </div>
                <form onSubmit={createSubCategory} className="space-y-4">
                  <div>
                    <label htmlFor="sub-name" className="text-xs font-bold text-sky-800 mb-1 block">Sub Category Name</label>
                    <input id="sub-name" type="text" value={subName} onChange={(e) => {
                      setSubName(e.target.value); setSubSlug(generateSlug(e.target.value));
                    }} title="Sub category name" aria-label="Sub category name" className="w-full bg-white border border-sky-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-sky-600" placeholder="e.g. Face Wash" />
                  </div>
                  <div>
                    <label htmlFor="sub-slug" className="text-xs font-bold text-sky-800 mb-1 block">Slug URL</label>
                    <input id="sub-slug" type="text" value={subSlug} onChange={(e) => setSubSlug(e.target.value)} 
                      title="Sub category slug" aria-label="Sub category slug" className="w-full bg-white border border-sky-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-sky-600" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-sky-800 mb-1 block">Sub Category Image</label>
                    {subImage ? (
                      <div className="relative w-16 h-16 rounded-lg border overflow-hidden">
                        <img src={subImage} alt="sub-icon" className="w-full h-full object-cover" />
                        <button type="button" onClick={() => setSubImage("")} aria-label="Remove image" className="absolute top-0 right-0 bg-red-500 text-white p-0.5"><X size={10}/></button>
                      </div>
                    ) : (
                      <label className="w-full h-12 flex items-center justify-center border border-dashed border-sky-300 rounded-xl cursor-pointer text-sky-500 hover:text-sky-700 hover:border-sky-600">
                        {isUploading ? <Loader2 size={16} className="animate-spin" /> : <ImagePlus size={16} className="mr-2" />} Upload Image
                        <input type="file" accept="image/*" className="hidden" onChange={handleSubImageUpload} />
                      </label>
                    )}
                  </div>
                  <button type="submit" disabled={!subName || !subSlug}
                    className="w-full bg-sky-600 text-white font-bold text-sm py-3 rounded-xl hover:bg-sky-700 transition-colors disabled:opacity-50 mb-2">
                    Create Sub Category
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Hierarchy Tree */}
          <div className="lg:col-span-2 space-y-4">
            {loading ? (
              <div className="fp-center py-20"><Loader2 className="animate-spin text-indigo-600" size={32} /></div>
            ) : motherCategories.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center text-slate-500">
                <FolderTree size={48} className="mx-auto mb-4 opacity-20" />
                No categories found. Start by creating a Mother Category.
              </div>
            ) : (
              motherCategories.map(mother => (
                <div key={mother.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
                  <div className="bg-slate-50 border-b border-slate-100 p-4 px-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg shadow-sm" style={{ backgroundColor: mother.colorHex }} />
                      <h3 className="font-extrabold text-slate-800 tracking-tight text-lg">{mother.name}</h3>
                      <span className="bg-slate-200 text-slate-600 text-[10px] uppercase font-black px-2 py-0.5 rounded-md">
                        {mother.categories.length} Children
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => startEditMother(mother)} title="Edit mother category" aria-label="Edit mother category" className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center hover:bg-amber-100">
                        <Edit2 size={16} />
                      </button>
                      <button onClick={() => setActiveMotherId(mother.id)} title="Add Sub Category" aria-label="Add Sub Category" className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center hover:bg-indigo-100">
                        <Plus size={16} />
                      </button>
                      <button onClick={() => deleteEntity('mother', mother.id)} title="Delete mother category" aria-label="Delete mother category" className="w-8 h-8 rounded-lg bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="p-6">
                    {mother.categories.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {mother.categories.map(cat => (
                          <div key={cat.id} className="flex flex-col bg-slate-50 p-4 rounded-2xl border border-slate-100 group">
                            <div className="flex justify-between items-center mb-2">
                              <h4 className="font-bold text-sm text-slate-700">{cat.name}</h4>
                              <div className="flex items-center gap-2">
                                <button onClick={() => setActiveCategoryId(cat.id)} title="Add Sub Category" aria-label="Add Sub Category" className="text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity hover:text-indigo-600">
                                  <Plus size={14} />
                                </button>
                                <button onClick={() => deleteEntity('main', cat.id)} title="Delete child category" aria-label="Delete child category" className="text-red-400 opacity-0 group-hover:opacity-100 transition-opacity hover:text-red-600">
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </div>
                            <span className="text-[10px] font-mono text-slate-400 mb-2">/{cat.slug}</span>
                            {cat.subCategories && cat.subCategories.length > 0 && (
                              <div className="mt-2 flex flex-wrap gap-1 border-t border-slate-200 pt-2">
                                {cat.subCategories.map(sub => (
                                  <span key={sub.id} className="text-[9px] bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full flex items-center gap-1">
                                    {sub.name}
                                    <button onClick={() => deleteEntity('sub', sub.id)} aria-label="Delete sub category" className="hover:text-red-500"><X size={8}/></button>
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-slate-400 text-center py-4">No child categories yet.</p>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

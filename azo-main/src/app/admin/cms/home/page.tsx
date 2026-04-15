"use client";

import { useEffect, useState } from "react";
import { apiClient } from "@/lib/api-client";
import { uploadImage } from "@/lib/upload-client";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Plus, Save, Trash2, Upload } from "lucide-react";
import { toAbsoluteMediaUrl } from "@/lib/media-url";

interface HomeBanner {
  id: string;
  title?: string;
  subtitle?: string;
  buttonText?: string;
  imageUrl: string;
  mobileImage?: string;
  placement: string;
  sortOrder: number;
  isActive: boolean;
}

interface HomeSection {
  id: string;
  sectionType: string;
  title: string;
  subtitle?: string;
  imageUrl?: string;
  linkUrl?: string;
  sortOrder: number;
  isActive: boolean;
}

export default function HomeCMSPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [banners, setBanners] = useState<HomeBanner[]>([]);
  const [sections, setSections] = useState<HomeSection[]>([]);
  const [newBannerImage, setNewBannerImage] = useState("");
  const [newBannerLocalPreview, setNewBannerLocalPreview] = useState("");
  const [newBannerTitle, setNewBannerTitle] = useState("");
  const [newBannerLink, setNewBannerLink] = useState("");
  const [newBannerPlacement, setNewBannerPlacement] = useState("home");
  const [newSectionType, setNewSectionType] = useState("featured");
  const [newSectionTitle, setNewSectionTitle] = useState("");
  const [motherCatSlugs, setMotherCatSlugs] = useState<string[]>([]);
  const [bannerDrafts, setBannerDrafts] = useState<Record<string, { title: string; buttonLink: string; sortOrder: number; placement: string }>>({});

  const loadAll = async () => {
    setLoading(true);
    try {
      const [bannerRes, sectionRes, catsRes] = await Promise.all([
        apiClient<{ data: HomeBanner[] }>("/api/home/banners?includeInactive=true"),
        apiClient<{ data: HomeSection[] }>("/api/home/sections?includeInactive=true"),
        apiClient<{ data: { slug: string }[] }>("/api/categories/mother"),
      ]);
      setBanners(bannerRes.data || []);
      setSections(sectionRes.data || []);
      setMotherCatSlugs((catsRes.data || []).map(c => c.slug));
      
      const nextDrafts: Record<string, { title: string; buttonLink: string; sortOrder: number; placement: string }> = {};
      (bannerRes.data || []).forEach((b) => {
        nextDrafts[b.id] = {
          title: b.title || "",
          buttonLink: b.buttonLink || "",
          sortOrder: b.sortOrder || 0,
          placement: b.placement || "home",
        };
      });
      setBannerDrafts(nextDrafts);
    } catch {
      toast({ title: "Failed to load home CMS data", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  useEffect(() => {
    return () => {
      if (newBannerLocalPreview) URL.revokeObjectURL(newBannerLocalPreview);
    };
  }, [newBannerLocalPreview]);

  const uploadAndSetBanner = async (file?: File) => {
    if (!file) return;
    setNewBannerLocalPreview(URL.createObjectURL(file));
    setSaving(true);
    try {
      const res = await uploadImage(file);
      setNewBannerImage(res.data.url);
      toast({ title: "Banner image uploaded" });
    } catch {
      toast({ title: "Image upload failed", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const createBanner = async () => {
    if (!newBannerImage) return;
    setSaving(true);
    try {
      await apiClient("/api/home/banners", {
        method: "POST",
        body: JSON.stringify({
          title: newBannerTitle || "New Banner",
          buttonLink: newBannerLink || "/shop",
          imageUrl: newBannerImage,
          placement: newBannerPlacement,
          sortOrder: banners.length,
          isActive: true,
        }),
      });
      setNewBannerImage("");
      setNewBannerLocalPreview("");
      setNewBannerTitle("");
      setNewBannerLink("");
      setNewBannerPlacement("home");
      await loadAll();
      toast({ title: "Banner added" });
    } catch (err: unknown) {
      toast({
        title: "Banner create failed",
        description: err instanceof Error ? err.message : "Unexpected error",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  const createSection = async () => {
    if (!newSectionType || !newSectionTitle) return;
    setSaving(true);
    try {
      await apiClient("/api/home/sections", {
        method: "POST",
        body: JSON.stringify({
          sectionType: newSectionType,
          title: newSectionTitle,
          sortOrder: sections.length,
          isActive: true,
        }),
      });
      setNewSectionTitle("");
      await loadAll();
      toast({ title: "Section added" });
    } catch (err: unknown) {
      toast({
        title: "Section create failed",
        description: err instanceof Error ? err.message : "Unexpected error",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  const toggleBanner = async (banner: HomeBanner) => {
    try {
      await apiClient(`/api/home/banners/${banner.id}`, {
        method: "PUT",
        body: JSON.stringify({ isActive: !banner.isActive }),
      });
      await loadAll();
    } catch {
      toast({ title: "Banner update failed", variant: "destructive" });
    }
  };

  const deleteBanner = async (id: string) => {
    try {
      await apiClient(`/api/home/banners/${id}`, { method: "DELETE" });
      await loadAll();
    } catch {
      toast({ title: "Banner delete failed", variant: "destructive" });
    }
  };

  const updateBannerMeta = async (id: string) => {
    const draft = bannerDrafts[id];
    if (!draft) return;
    try {
      await apiClient(`/api/home/banners/${id}`, {
        method: "PUT",
        body: JSON.stringify({
          title: draft.title || "Untitled Banner",
          buttonLink: draft.buttonLink || "/shop",
          placement: draft.placement || "home",
          sortOrder: Number(draft.sortOrder || 0),
        }),
      });
      await loadAll();
      toast({ title: "Banner metadata updated" });
    } catch (err: unknown) {
      toast({
        title: "Banner update failed",
        description: err instanceof Error ? err.message : "Unexpected error",
        variant: "destructive",
      });
    }
  };

  const toggleSection = async (section: HomeSection) => {
    try {
      await apiClient(`/api/home/sections/${section.id}`, {
        method: "PUT",
        body: JSON.stringify({ isActive: !section.isActive }),
      });
      await loadAll();
    } catch {
      toast({ title: "Section update failed", variant: "destructive" });
    }
  };

  const deleteSection = async (id: string) => {
    try {
      await apiClient(`/api/home/sections/${id}`, { method: "DELETE" });
      await loadAll();
    } catch {
      toast({ title: "Section delete failed", variant: "destructive" });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center">
        <Loader2 className="animate-spin text-pink-600" size={32} />
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-black uppercase tracking-tight text-neutral-900">Home CMS</h1>
        <p className="text-xs font-bold uppercase tracking-widest text-neutral-400">Dynamic banner and section management</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border rounded-2xl p-5 space-y-4">
          <h2 className="text-sm font-black uppercase tracking-widest text-pink-600">Add Banner</h2>
          <input
            value={newBannerTitle}
            onChange={(e) => setNewBannerTitle(e.target.value)}
            placeholder="Banner title"
            className="w-full h-11 px-4 rounded-xl border bg-neutral-50"
          />
          <input
            value={newBannerLink}
            onChange={(e) => setNewBannerLink(e.target.value)}
            placeholder="Banner link (e.g. /shop/flashsell)"
            className="w-full h-11 px-4 rounded-xl border bg-neutral-50"
          />
          <select 
            value={newBannerPlacement}
            onChange={(e) => setNewBannerPlacement(e.target.value)}
            className="w-full h-11 px-4 rounded-xl border bg-neutral-50"
          >
            <option value="home">Home Page Banner</option>
            {motherCatSlugs.map(slug => (
              <option key={slug} value={`mother-category-${slug}`}>
                Mother Category: {slug}
              </option>
            ))}
          </select>
          <div className="flex items-center gap-3">
            <label className="h-11 px-4 rounded-xl border bg-neutral-50 inline-flex items-center gap-2 cursor-pointer">
              <Upload size={14} /> Upload image
              <input type="file" className="hidden" accept="image/*" onChange={(e) => uploadAndSetBanner(e.target.files?.[0])} />
            </label>
            {newBannerImage && <span className="text-xs text-emerald-600 font-bold">Image ready</span>}
          </div>
          {newBannerLocalPreview && (
            <div className="w-full h-36 rounded-xl border overflow-hidden bg-neutral-50">
              <img src={newBannerLocalPreview} alt="New banner preview" className="w-full h-full object-cover" />
            </div>
          )}
          <button
            onClick={createBanner}
            disabled={!newBannerImage || saving}
            className="h-11 px-5 rounded-xl bg-pink-600 text-white text-xs font-black uppercase tracking-widest disabled:opacity-50"
          >
            {saving ? "Saving..." : "Add Banner"}
          </button>
        </div>

        <div className="bg-white border rounded-2xl p-5 space-y-4">
          <h2 className="text-sm font-black uppercase tracking-widest text-blue-600">Add Section</h2>
          <select
            value={newSectionType}
            onChange={(e) => setNewSectionType(e.target.value)}
            className="w-full h-11 px-4 rounded-xl border bg-neutral-50"
          >
            <option value="featured">featured</option>
            <option value="flash-sale">flash-sale</option>
            <option value="trending">trending</option>
            <option value="new-arrivals">new-arrivals</option>
          </select>
          <input
            value={newSectionTitle}
            onChange={(e) => setNewSectionTitle(e.target.value)}
            placeholder="Section title"
            className="w-full h-11 px-4 rounded-xl border bg-neutral-50"
          />
          <button
            onClick={createSection}
            disabled={!newSectionTitle || saving}
            className="h-11 px-5 rounded-xl bg-blue-600 text-white text-xs font-black uppercase tracking-widest disabled:opacity-50"
          >
            {saving ? "Saving..." : "Add Section"}
          </button>
        </div>
      </div>

      <div className="bg-white border rounded-2xl p-5 space-y-3">
        <h2 className="text-sm font-black uppercase tracking-widest text-neutral-900">Banners</h2>
        {banners.length === 0 ? <p className="text-sm text-neutral-500">No banners found</p> : null}
        {banners.map((banner) => (
          <div key={banner.id} className="flex items-start gap-3 border rounded-xl p-3">
            <img
              src={toAbsoluteMediaUrl(banner.imageUrl)}
              alt={banner.title || "Banner"}
              className="w-20 h-12 rounded-md object-cover"
              onError={(e) => {
                const target = e.currentTarget;
                target.src = "https://picsum.photos/seed/banner-fallback/120/72";
              }}
            />
            <div className="flex-1 min-w-0 space-y-2">
              <input
                value={bannerDrafts[banner.id]?.title || ""}
                onChange={(e) =>
                  setBannerDrafts((prev) => ({
                    ...prev,
                    [banner.id]: {
                      ...prev[banner.id],
                      title: e.target.value,
                    },
                  }))
                }
                className="w-full h-9 px-3 rounded-lg border bg-neutral-50 text-sm font-bold"
              />
              <input
                value={bannerDrafts[banner.id]?.buttonLink || ""}
                onChange={(e) =>
                  setBannerDrafts((prev) => ({
                    ...prev,
                    [banner.id]: {
                       ...prev[banner.id],
                      buttonLink: e.target.value,
                    },
                  }))
                }
                className="w-full h-9 px-3 rounded-lg border bg-neutral-50 text-xs"
                placeholder="/shop"
              />
              <select
                value={bannerDrafts[banner.id]?.placement || banner.placement}
                onChange={(e) =>
                  setBannerDrafts((prev) => ({
                    ...prev,
                    [banner.id]: {
                      ...prev[banner.id],
                      placement: e.target.value,
                    },
                  }))
                }
                className="w-full h-9 px-3 rounded-lg border bg-neutral-50 text-xs"
              >
                  <option value="home">Home Page Banner</option>
                  {motherCatSlugs.map(slug => (
                    <option key={slug} value={`mother-category-${slug}`}>
                      Mother Category: {slug}
                    </option>
                  ))}
              </select>
              <div className="flex items-center gap-2">
                <span className="text-xs text-neutral-500">Sort:</span>
                <input
                  type="number"
                  value={bannerDrafts[banner.id]?.sortOrder ?? banner.sortOrder}
                  onChange={(e) =>
                    setBannerDrafts((prev) => ({
                      ...prev,
                      [banner.id]: {
                        ...prev[banner.id],
                        sortOrder: Number(e.target.value || 0),
                      },
                    }))
                  }
                  className="w-20 h-8 px-2 rounded-lg border bg-neutral-50 text-xs"
                />
                <span className="text-xs text-neutral-500">{banner.isActive ? "Active" : "Inactive"}</span>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <button onClick={() => updateBannerMeta(banner.id)} className="h-9 px-3 rounded-lg border text-xs font-bold inline-flex items-center gap-1">
                <Save size={12} /> Save
              </button>
              <button onClick={() => toggleBanner(banner)} className="h-9 px-3 rounded-lg border text-xs font-bold">
                {banner.isActive ? "Disable" : "Enable"}
              </button>
              <button onClick={() => deleteBanner(banner.id)} className="h-9 w-9 rounded-lg border text-red-600 grid place-items-center">
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white border rounded-2xl p-5 space-y-3">
        <h2 className="text-sm font-black uppercase tracking-widest text-neutral-900">Sections</h2>
        {sections.length === 0 ? <p className="text-sm text-neutral-500">No sections found</p> : null}
        {sections.map((section) => (
          <div key={section.id} className="flex items-center gap-3 border rounded-xl p-3">
            <div className="h-9 w-9 rounded-lg bg-neutral-100 grid place-items-center">
              <Plus size={14} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-black truncate">{section.title}</p>
              <p className="text-xs text-neutral-500">{section.sectionType} • #{section.sortOrder} • {section.isActive ? "Active" : "Inactive"}</p>
            </div>
            <button onClick={() => toggleSection(section)} className="h-9 px-3 rounded-lg border text-xs font-bold">
              {section.isActive ? "Disable" : "Enable"}
            </button>
            <button onClick={() => deleteSection(section.id)} className="h-9 w-9 rounded-lg border text-red-600 grid place-items-center">
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}


"use client";

import Link from 'next/link';
import { ChevronRight, Camera } from 'lucide-react';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { useEffect, useState } from 'react';
import { apiClient } from '@/lib/api-client';

// ─── Interfaces ───────────────────────────────────────────────────────────────
// Schema representing the high-level mother categories from the database
interface MotherCategory {
  id: string;
  name: string;
  slug: string;
  image?: string;
  bannerImage?: string;
}

// ─── CategorySection Component ────────────────────────────────────────────────
// Dynamically fetches and displays highly visual mother category cards 
// with CMS/admin editing affordances natively embedded in the UI.
export function CategorySection() {
  const [categories, setCategories] = useState<MotherCategory[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch hierarchical Mother Categories on mount
  useEffect(() => {
    apiClient<{ data: MotherCategory[] }>("/api/categories/mother")
      .then(res => setCategories(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return null;
  if (!categories || categories.length === 0) return null;
  return (
    <section className="py-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-8 bg-primary rounded-full" />
          <h2 className="text-2xl font-black font-headline uppercase tracking-tighter">Mother Categories</h2>
        </div>
        <Link 
          href="/shop" 
          className="text-primary font-black text-[10px] uppercase tracking-widest flex items-center gap-1 hover:underline"
        >
          View Full Catalog <ChevronRight size={14} strokeWidth={3} />
        </Link>
      </div>

      {/* Cards Scroll Area */}
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex gap-4 pb-4 px-1">
          {categories.map((cat) => (
            <Link 
              key={cat.id} 
              href={`/shop/${cat.slug}`}
              className="relative group w-[180px] md:w-[240px] aspect-[4/5] overflow-hidden rounded-3xl shadow-xl block shrink-0 border-4 border-white transition-all hover:scale-[1.02]"
            >
              {/* Background Image */}
              <img 
                src={cat.image || 'https://images.unsplash.com/photo-1549298916-b41d501d3772'} 
                alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              
              {/* Visual Protocol Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              
              {/* Edit Trigger - Visual Hint for CMS functionality */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-white/20 backdrop-blur-md p-2 rounded-full border border-white/30 text-white">
                  <Camera size={14} />
                </div>
              </div>

              {/* Content */}
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                <div className="bg-primary/20 backdrop-blur-md px-3 py-1 rounded-full border border-primary/30 w-fit">
                  <p className="text-[8px] font-black uppercase tracking-widest text-primary-foreground">Protocol Active</p>
                </div>
                <h3 className="font-black text-xl md:text-2xl font-headline tracking-tighter leading-tight uppercase">
                  {cat.name}
                </h3>
                <div className="flex items-center gap-1 text-[9px] font-black opacity-70 group-hover:opacity-100 transition-opacity uppercase tracking-[0.2em]">
                  Initialize Node <ChevronRight size={12} strokeWidth={4} />
                </div>
              </div>
            </Link>
          ))}
        </div>
        <ScrollBar orientation="horizontal" className="invisible" />
      </ScrollArea>
    </section>
  );
}

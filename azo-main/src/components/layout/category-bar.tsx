
"use client";

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ChevronRight, Home, LayoutGrid, Zap } from 'lucide-react';
import { fetchMotherCategories, type LiveMotherCategory } from '@/lib/live-store';

export function CategoryBar() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [categories, setCategories] = useState<LiveMotherCategory[]>([]);

  useEffect(() => {
    fetchMotherCategories()
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  const activeCategoryData = useMemo(
    () => categories.find((c) => c.id === activeCategory),
    [activeCategory, categories]
  );

  if (!categories.length) return null;

  return (
    <div 
      className="hidden md:block sticky top-16 z-[60] w-full bg-black text-white border-b border-white/10"
      onMouseLeave={() => setActiveCategory(null)}
    >
      <div className="balanced-container relative flex items-center h-10">
        {/* Fixed Home Icon */}
        <Link href="/" className="flex items-center justify-center min-w-[40px] h-full hover:bg-white/10 transition-colors">
          <Home size={16} />
        </Link>
        
        {/* Scrollable list of Mother Categories */}
        <div className="flex-1 flex items-center h-full overflow-x-auto no-scrollbar scroll-smooth">
          {categories.map((cat) => (
            <div 
              key={cat.id}
              className="h-full"
              onMouseEnter={() => setActiveCategory(cat.id)}
            >
              <Link 
                href={`/shop/${cat.slug}`}
                className={cn(
                  "flex items-center px-4 h-full text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-colors hover:bg-white/10 border-r border-white/5",
                  activeCategory === cat.id && "bg-white/10"
                )}
              >
                {cat.name}
              </Link>
            </div>
          ))}
        </div>

        {/* Global Shop Link */}
        <Link href="/shop" className="flex items-center gap-2 px-4 h-full text-[10px] font-black uppercase tracking-widest bg-primary hover:bg-primary/90 transition-colors shrink-0">
          <LayoutGrid size={14} /> Shop All
        </Link>

        {/* Mega Menu Dropdown */}
        {activeCategoryData && (
          <div 
            className="absolute top-full left-0 w-full bg-white text-black shadow-2xl rounded-b-3xl animate-in fade-in slide-in-from-top-1 duration-300 z-[100] border-x border-b border-black/5"
            onMouseEnter={() => setActiveCategory(activeCategoryData.id)}
          >
            <div className="balanced-container py-12 grid grid-cols-12 gap-8">
              {/* Mother Category Promo */}
              <div className="col-span-3 space-y-4">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-lg group relative">
                  <img src={activeCategoryData.image || activeCategoryData.bannerImage || "https://picsum.photos/seed/mother/500/700"} alt={activeCategoryData.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-70">Mother Category</p>
                    <h3 className="text-xl font-black uppercase tracking-tighter">{activeCategoryData.name}</h3>
                  </div>
                </div>
                <p className="text-xs font-bold text-neutral-500 uppercase tracking-tight px-1">
                  {activeCategoryData.description || "Explore category catalog"}
                </p>
              </div>

              {/* Categories Grid */}
              <div className="col-span-9 grid grid-cols-3 gap-8 border-l border-neutral-100 pl-8">
                {activeCategoryData.categories.map((cat) => (
                  <div key={cat.id} className="space-y-5">
                    <h4 className="font-black text-[11px] uppercase tracking-[0.2em] flex items-center gap-2 text-primary border-b border-primary/10 pb-2">
                      <Zap size={12} fill="currentColor" /> {cat.name}
                    </h4>
                    <ul className="space-y-3">
                      {cat.subCategories.map((sub) => (
                        <li key={sub.id}>
                          <Link 
                            href={`/shop?mother=${encodeURIComponent(activeCategoryData.slug)}&category=${encodeURIComponent(cat.slug)}&sub=${encodeURIComponent(sub.slug)}`} 
                            className="text-xs font-bold text-neutral-600 hover:text-primary flex items-center justify-between group transition-all"
                          >
                            {sub.name}
                            <ChevronRight size={12} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            {/* Mega Menu Footer */}
            <div className="bg-neutral-50 p-5 text-center border-t border-black/5 rounded-b-3xl">
               <Link href={`/shop/${activeCategoryData.slug}`} className="text-[10px] font-black uppercase tracking-[0.4em] hover:text-primary transition-colors text-muted-foreground">
                 Initialize Global {activeCategoryData.name} Inventory Protocol
               </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

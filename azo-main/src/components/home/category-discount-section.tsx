
"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { fetchMotherCategories, type LiveMotherCategory } from '@/lib/live-store';

export function CategoryDiscountSection() {
  const [items, setItems] = useState<LiveMotherCategory[]>([]);

  useEffect(() => {
    fetchMotherCategories()
      .then((data) => setItems(data.slice(0, 8)))
      .catch(() => setItems([]));
  }, []);

  if (!items.length) return null;

  return (
    <section className="mb-8 overflow-hidden rounded-2xl border-2 border-primary/5 shadow-xl bg-white">
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex gap-0">
          {items.map((item) => (
            <div 
              key={item.id} 
              className="relative group w-[150px] md:w-[245px] aspect-[4/5] shrink-0 overflow-hidden border-r-2 border-primary/5 last:border-r-0"
            >
              {/* Background Image */}
              <img 
                src={item.bannerImage || item.image || `https://picsum.photos/seed/${item.slug}/500/600`} 
                alt={item.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                data-ai-hint="category discount"
              />
              
              {/* Solid White Box Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-white p-3 md:p-5 text-center space-y-1 border-t-2 border-primary/5">
                {/* Brand Placeholder Logos */}
                <div className="flex items-center justify-center gap-2 mb-1">
                  {item.categories.slice(0, 2).map((cat) => (
                    <span key={cat.id} className="text-[8px] md:text-[9px] font-black uppercase tracking-widest text-muted-foreground/60 border-x px-1.5 leading-none">
                      {cat.name}
                    </span>
                  ))}
                </div>
                
                {/* Title */}
                <p className="text-[9px] md:text-[10px] font-black text-neutral-500 truncate uppercase tracking-tight">
                  {item.name}
                </p>
                
                {/* Offer */}
                <p className="text-sm md:text-xl font-black text-primary uppercase tracking-tighter">
                  UP TO 40% OFF
                </p>
              </div>
              
              {/* Click Layer */}
              <Link href={`/shop/${item.slug}`} className="absolute inset-0 z-10" aria-label={item.name} />
            </div>
          ))}
        </div>
        <ScrollBar orientation="horizontal" className="invisible" />
      </ScrollArea>
    </section>
  );
}

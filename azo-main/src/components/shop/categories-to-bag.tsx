
"use client";

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { fetchMotherCategories, type LiveMotherCategory } from '@/lib/live-store';
import { useI18n } from '@/lib/i18n';

interface CategoriesToBagProps {
  categorySlug: string;
}

export function CategoriesToBag({ categorySlug }: CategoriesToBagProps) {
  const { t } = useI18n();
  const [tree, setTree] = useState<LiveMotherCategory[]>([]);

  useEffect(() => {
    fetchMotherCategories()
      .then(setTree)
      .catch(() => setTree([]));
  }, []);

  const categoryData = useMemo(() => {
    return tree.find(c => c.slug === categorySlug);
  }, [categorySlug, tree]);

  const items = useMemo(() => {
    if (!categoryData?.categories) return [];

    return categoryData.categories.map(cat => ({
      name: cat.name,
      slug: cat.slug,
      image: cat.image || categoryData.image || categoryData.bannerImage || `https://picsum.photos/seed/${categorySlug}-${cat.slug}/400/400`
    }));
  }, [categoryData, categorySlug]);

  if (items.length === 0) return null;

  return (
    <section className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-1.5 h-6 bg-primary rounded-full" />
        <h2 className="text-xl font-black font-headline uppercase tracking-tighter">{t('shop.initialize')}</h2>
      </div>

      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex gap-4 pb-4 px-1">
          {items.map((item, idx) => (
            <Link 
              key={idx} 
              href={`/shop?mother=${encodeURIComponent(categoryData?.slug || '')}&category=${encodeURIComponent(item.slug)}`}
              className="group w-[140px] md:w-[180px] shrink-0 space-y-4"
            >
              <div className="aspect-square bg-white rounded-3xl overflow-hidden shadow-soft border-4 border-white transition-all duration-500 group-hover:border-primary group-hover:shadow-xl group-hover:scale-105">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  data-ai-hint="category item"
                />
              </div>
              <div className="text-center space-y-1 px-1">
                <p className="text-[11px] font-black uppercase tracking-tight group-hover:text-primary transition-colors">
                  {item.name}
                </p>
                <p className="text-[8px] font-bold text-muted-foreground uppercase tracking-widest opacity-60">{t('shop.explore_node')}</p>
              </div>
            </Link>
          ))}
        </div>
        <ScrollBar orientation="horizontal" className="invisible" />
      </ScrollArea>
    </section>
  );
}

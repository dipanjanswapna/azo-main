
"use client";

import { useState, useMemo, useEffect } from 'react';
import { type Product } from '@/app/lib/products';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from '@/components/ui/carousel';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { ProductCard } from '@/components/home/product-card';
import { cn } from '@/lib/utils';
import { fetchMotherCategories, fetchShopProducts, toUiProduct, type LiveMotherCategory } from '@/lib/live-store';

interface CategoryNewArrivalsProps {
  categorySlug: string;
}

export function CategoryNewArrivals({ categorySlug }: CategoryNewArrivalsProps) {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [tree, setTree] = useState<LiveMotherCategory[]>([]);

  useEffect(() => {
    Promise.all([fetchShopProducts(140), fetchMotherCategories()])
      .then(([products, categories]) => {
        setAllProducts(products.map(toUiProduct));
        setTree(categories);
      })
      .catch(() => {
        setAllProducts([]);
        setTree([]);
      });
  }, []);

  const motherCategory = useMemo(() => {
    return tree.find(c => c.slug === categorySlug);
  }, [categorySlug, tree]);

  const baseProducts = useMemo(() => {
    if (!motherCategory) return [];
    // Filter by matching mother category name
    return allProducts.filter(p => 
      p.motherCategory.toLowerCase() === motherCategory.name.toLowerCase()
    );
  }, [motherCategory, allProducts]);

  const filterOptions = useMemo(() => {
    if (!motherCategory) return ['All Products'];
    const opts = ['All Products'];
    motherCategory.categories.forEach(cat => opts.push(cat.name.toUpperCase()));
    return opts;
  }, [motherCategory]);

  const [activeFilter, setActiveFilter] = useState('All Products');

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'All Products') return baseProducts;
    return baseProducts.filter(p => p.category.toUpperCase() === activeFilter);
  }, [baseProducts, activeFilter]);

  if (baseProducts.length === 0) return null;

  return (
    <section className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center gap-3">
        <h2 className="text-lg sm:text-xl md:text-2xl font-black font-headline uppercase tracking-tighter">Inventory Protocol</h2>
      </div>

      <div className="border-4 border-primary/5 rounded-[2rem] p-4 md:p-8 bg-white shadow-xl space-y-8">
        {/* Filter Pills */}
        <div className="space-y-4">
          <ScrollArea className="w-full whitespace-nowrap">
            <div className="flex gap-2.5 px-1">
              {filterOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => setActiveFilter(option)}
                  className={cn(
                    "px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.15em] border-2 transition-all active:scale-95",
                    activeFilter === option 
                      ? "bg-primary border-primary text-white shadow-lg" 
                      : "bg-white border-neutral-100 text-neutral-400 hover:border-primary/30 hover:text-primary"
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
            <ScrollBar orientation="horizontal" className="invisible" />
          </ScrollArea>
        </div>

        {/* Product Carousel - 5 per row Desktop, 3 Tablet, 2 Mobile */}
        <div className="relative group px-1 md:px-0">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4 md:-ml-6">
              {filteredProducts.map((product) => (
                <CarouselItem key={product.id} className="pl-4 md:pl-6 basis-1/2 md:basis-1/3 lg:basis-1/5">
                  <div className="h-full py-2">
                    <ProductCard product={product} />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            
            <CarouselPrevious className="hidden md:flex -left-8 bg-white border-2 border-primary/10 shadow-2xl text-primary hover:bg-primary hover:text-white h-12 w-12 z-20 rounded-xl transition-all" />
            <CarouselNext className="hidden md:flex -right-8 bg-white border-2 border-primary/10 shadow-2xl text-primary hover:bg-primary hover:text-white h-12 w-12 z-20 rounded-xl transition-all" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}

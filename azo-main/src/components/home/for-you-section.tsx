
"use client";

import { useState, useEffect } from 'react';
import type { Product } from '@/app/lib/products';
import { ProductCard } from './product-card';
import { Button } from '@/components/ui/button';
import { ChevronRight, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import { fetchShopProducts, toUiProduct } from '@/lib/live-store';

export function ForYouSection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [visibleCount, setVisibleCount] = useState(32);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchShopProducts(200)
      .then((data) => {
        const shuffled = data.map(toUiProduct).sort(() => Math.random() - 0.5);
        setProducts(shuffled);
      })
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 16);
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-muted-foreground flex flex-col items-center gap-2">
        <RefreshCw className="animate-spin text-primary" size={32} />
        <p className="font-bold text-sm uppercase tracking-widest">Loading Your Collection...</p>
      </div>
    );
  }

  return (
    <section className="py-8 space-y-6">
      {/* Simplified Header like Category Section */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-8 bg-primary rounded-full" />
          <h2 className="text-2xl font-black font-headline uppercase">For You</h2>
        </div>
        <Link 
          href="#" 
          className="text-primary font-bold text-sm flex items-center gap-1 hover:underline"
        >
          View All <ChevronRight size={16} />
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
        {products.slice(0, visibleCount).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {visibleCount < products.length && (
        <div className="flex justify-center pt-8">
          <Button 
            onClick={handleLoadMore}
            variant="outline" 
            className="h-12 px-10 border-2 border-primary text-primary hover:bg-primary hover:text-white rounded-xl font-bold uppercase tracking-widest text-xs transition-all duration-300 shadow-md"
          >
            Load More
          </Button>
        </div>
      )}
    </section>
  );
}

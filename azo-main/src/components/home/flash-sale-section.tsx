
"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Star, ChevronRight, Zap, Plus } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { type Product } from '@/app/lib/products';
import { Card, CardContent } from '@/components/ui/card';
import { useCart } from '@/app/lib/cart-context';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useEffect, useState } from 'react';
import { fetchShopProducts, toUiProduct } from '@/lib/live-store';

export function FlashSaleSection() {
  const [flashSaleProducts, setFlashSaleProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetchShopProducts(100)
      .then((data) => {
        const mapped = data.map(toUiProduct);
        setFlashSaleProducts(mapped.filter((p) => (p.discount || 0) > 0).slice(0, 8));
      })
      .catch(() => setFlashSaleProducts([]));
  }, []);

  if (!flashSaleProducts.length) return null;

  return (
    <section className="py-8 space-y-6 bg-white rounded-2xl border-2 border-primary p-4 md:p-6 shadow-sm mb-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <Badge className="bg-primary text-white text-xs md:text-sm px-4 py-1 rounded-full font-black uppercase tracking-wider flex items-center gap-2">
            <Zap size={14} fill="currentColor" /> Flash Sale
          </Badge>
        </div>
        <Link 
          href="/shop/flashsell" 
          className="text-primary font-bold text-sm flex items-center gap-1 hover:underline"
        >
          View All <ChevronRight size={16} />
        </Link>
      </div>

      <div className="w-full aspect-[12/3] md:aspect-[12/2.5] rounded-xl overflow-hidden shadow-soft">
        <img 
          src="https://picsum.photos/seed/flash-global-hero/1200/400" 
          alt="Flash Sale Campaign" 
          className="w-full h-full object-cover"
        />
      </div>

      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex gap-4 pb-4">
          {flashSaleProducts.map((product) => (
            <FlashSaleCard key={product.id} product={product} />
          ))}
        </div>
        <ScrollBar orientation="horizontal" className="invisible" />
      </ScrollArea>
    </section>
  );
}

function FlashSaleCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const router = useRouter();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast({
      title: "Flash Item Added!",
      description: `${product.name} is now in your cart.`,
    });
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    router.push('/checkout');
  };

  return (
    <Card className="group border border-transparent hover:border-primary/10 hover:shadow-soft transition-all duration-300 bg-white rounded-xl overflow-hidden flex flex-col h-full w-[160px] md:w-[200px] shrink-0">
      <div className="relative aspect-square overflow-hidden bg-secondary/50">
        {product.discount && (
          <div className="absolute top-2 left-2 z-10 bg-green-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-sm">
            -{product.discount}%
          </div>
        )}
        
        <Link href={`/products/${product.id}`} className="block h-full">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        <button 
          onClick={handleBuyNow}
          className="absolute bottom-2 left-2 right-2 bg-primary text-white text-[9px] font-black py-2 rounded-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all flex items-center justify-center gap-1 uppercase tracking-tighter shadow-lg"
        >
          <Zap size={10} fill="currentColor" /> Buy Now
        </button>
      </div>

      <CardContent className="p-3 flex-1 flex flex-col justify-between gap-1 bg-white">
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-yellow-500">
              <Star size={10} fill="currentColor" />
              <span className="text-[10px] font-bold text-foreground">{product.rating}</span>
            </div>
            {product.stock && (
              <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-tighter">
                {product.stock} Left
              </span>
            )}
          </div>
          <h3 className="font-bold text-xs md:text-sm line-clamp-1 group-hover:text-primary transition-colors">
            <Link href={`/products/${product.id}`}>{product.name}</Link>
          </h3>
        </div>
        
        <div className="flex items-center justify-between gap-2 mt-2">
          <div className="flex flex-col">
            <span className="text-sm md:text-base font-black text-primary">${product.price}</span>
            {product.oldPrice && (
              <span className="text-[10px] text-muted-foreground line-through">
                ${product.oldPrice}
              </span>
            )}
          </div>
          <Button 
            onClick={handleAddToCart} 
            size="icon"
            className="h-8 w-8 rounded-lg bg-primary hover:bg-primary/90 text-white shadow-sm"
          >
            <Plus size={16} />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

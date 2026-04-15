
"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Plus, Star, Heart, Zap, Calendar, Bookmark } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Product } from '@/app/lib/products';
import { useCart } from '@/app/lib/cart-context';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { toAbsoluteMediaUrl } from '@/lib/media-url';

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const router = useRouter();
  const safeName = product?.name || 'Unnamed Product';
  const safeImage = toAbsoluteMediaUrl(product?.image) || 'https://picsum.photos/seed/product-fallback/600/600';
  const safePrice = Number.isFinite(Number(product?.price)) ? Number(product.price) : 0;
  const safeOldPrice = Number.isFinite(Number(product?.oldPrice)) ? Number(product.oldPrice) : null;
  const safeRating = Number.isFinite(Number(product?.rating)) ? Number(product.rating) : 4.8;
  const safeStock = Number.isFinite(Number(product?.stock)) ? Number(product.stock) : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast({
      title: product.isPreOrder ? "Pre-order Added!" : product.isPreBook ? "Pre-booking Added!" : "Added to Cart!",
      description: `${safeName} has been added to your shopping cart.`,
    });
  };

  const handleAction = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    router.push('/checkout');
  };

  const actionText = product.isPreOrder ? "Pre-order" : product.isPreBook ? "Pre-book" : "Buy Now";
  const actionColor = product.isPreOrder ? "bg-blue-600" : product.isPreBook ? "bg-emerald-600" : "bg-primary";

  return (
    <Card className="group border border-primary/5 hover:border-primary/20 hover:shadow-soft transition-all duration-300 bg-white rounded-xl overflow-hidden flex flex-col h-full">
      <div className="relative aspect-square overflow-hidden bg-primary/5">
        {/* Special Status Badges */}
        {product.isPreOrder && (
          <div className="absolute top-2 left-2 z-10 bg-blue-600 text-white text-[9px] font-black px-2 py-0.5 rounded-full shadow-sm flex items-center gap-1 uppercase tracking-widest">
            <Calendar size={10} /> Pre-order
          </div>
        )}
        {product.isPreBook && (
          <div className="absolute top-2 left-2 z-10 bg-emerald-600 text-white text-[9px] font-black px-2 py-0.5 rounded-full shadow-sm flex items-center gap-1 uppercase tracking-widest">
            <Bookmark size={10} /> Pre-book
          </div>
        )}

        <Link href={`/products/${product.id}`} className="block h-full">
          <img 
            src={safeImage}
            alt={safeName}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.src = 'https://picsum.photos/seed/product-fallback/600/600';
            }}
          />
        </Link>
        <button 
          className="absolute top-2 right-2 h-7 w-7 rounded-full bg-white shadow-sm flex items-center justify-center text-muted-foreground hover:text-primary transition-colors border"
        >
          <Heart size={14} />
        </button>
        
        {/* Action Overlay Button */}
        <button 
          onClick={handleAction}
          className={cn(
            "absolute bottom-2 left-2 right-2 text-white text-[10px] font-black py-2 rounded-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all flex items-center justify-center gap-1 uppercase tracking-widest shadow-lg",
            actionColor
          )}
        >
          {product.isPreOrder ? <Calendar size={10} /> : product.isPreBook ? <Bookmark size={10} /> : <Zap size={10} fill="currentColor" />} 
          {actionText}
        </button>
      </div>

      <CardContent className="p-3 flex-1 flex flex-col justify-between gap-1">
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-yellow-500">
              <Star size={10} fill="currentColor" />
              <span className="text-[10px] font-bold text-foreground">{safeRating.toFixed(1)}</span>
            </div>
            {product.stock !== undefined && !product.isPreOrder && !product.isPreBook && (
              <span className="text-[9px] font-black text-primary uppercase tracking-tighter">
                {safeStock} LEFT
              </span>
            )}
            {(product.isPreOrder || product.isPreBook) && (
              <span className="text-[9px] font-black text-muted-foreground uppercase tracking-tighter">
                Limited Slots
              </span>
            )}
          </div>
          <h3 className="font-bold text-xs md:text-sm line-clamp-1 group-hover:text-primary transition-colors text-neutral-800">
            <Link href={`/products/${product.id}`}>{safeName}</Link>
          </h3>
        </div>
        
        <div className="flex items-center justify-between gap-2 mt-2">
          <div className="flex flex-col leading-tight">
            <span className="text-sm md:text-base font-black text-primary">${safePrice.toFixed(2)}</span>
            {safeOldPrice && (
              <span className="text-[10px] text-muted-foreground line-through font-bold">
                ${safeOldPrice.toFixed(2)}
              </span>
            )}
          </div>
          <Button 
            onClick={handleAddToCart} 
            size="icon"
            className={cn(
              "h-8 w-8 rounded-lg text-white shadow-sm shrink-0",
              actionColor
            )}
          >
            <Plus size={16} strokeWidth={3} />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

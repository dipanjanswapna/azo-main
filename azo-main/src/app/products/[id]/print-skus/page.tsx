"use client";

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import type { Product } from '@/app/lib/products';
import { Button } from '@/components/ui/button';
import { QrCode, Printer, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { apiClient } from '@/lib/api-client';
import { toUiProduct, type LiveProductApiItem } from '@/lib/live-store';

export default function PrintSkusPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (!id || Array.isArray(id)) return;
    apiClient<{ data: LiveProductApiItem }>(`/api/products/${id}`)
      .then((res) => setProduct(toUiProduct(res.data)))
      .catch(() => setProduct(null));
  }, [id]);

  if (!product) return <div>Product not found</div>;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8 flex items-center justify-between print:hidden">
        <Button asChild variant="ghost" className="text-primary font-bold">
          <Link href={`/products/${id}`}><ChevronLeft className="mr-2" /> Back to Product</Link>
        </Button>
        <Button onClick={() => window.print()} className="bg-primary hover:bg-primary/90 rounded-xl font-bold">
          <Printer className="mr-2" /> Print Now
        </Button>
      </div>

      <div className="space-y-8 bg-white p-8 rounded-3xl border print:border-none print:shadow-none">
        <div className="border-b pb-6">
          <h1 className="text-3xl font-black font-headline uppercase tracking-tighter">{product.name}</h1>
          <p className="text-muted-foreground font-bold uppercase tracking-widest text-xs mt-1">Master Variant SKU Sheet</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {/* Base Product */}
          <SkuLabel 
            name={product.name} 
            variant="Base Model" 
            sku={product.baseSku} 
            price={product.price} 
          />

          {/* Variants */}
          {product.variants?.map((v) => (
            <SkuLabel 
              key={v.sku}
              name={product.name}
              variant={`${v.color || ''} ${v.size || ''} ${v.model || ''}`.trim()}
              sku={v.sku}
              price={product.price + v.priceModifier}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function SkuLabel({ name, variant, sku, price }: { name: string, variant: string, sku: string, price: number }) {
  return (
    <div className="p-4 border-2 border-neutral-100 rounded-2xl flex flex-col items-center text-center space-y-3 print:border-black print:rounded-none">
      <p className="text-[10px] font-black uppercase text-primary tracking-widest leading-tight">{name}</p>
      <p className="text-[9px] font-bold text-muted-foreground uppercase leading-tight line-clamp-1">{variant}</p>
      <div className="bg-white p-2 border rounded-xl print:border-black">
        <QrCode size={100} strokeWidth={1.5} />
      </div>
      <div className="space-y-0.5">
        <p className="text-sm font-black tracking-tight">{sku}</p>
        <p className="text-xs font-bold text-primary">${price.toFixed(2)}</p>
      </div>
    </div>
  );
}

"use client";

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import type { Product, ProductVariant } from '@/app/lib/products';
import { useCart } from '@/app/lib/cart-context';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  ShoppingCart,
  Check,
  Star,
  Shield,
  Truck,
  Info,
  Settings,
  Globe,
  QrCode,
  ChevronRight,
  Zap,
  Calendar,
  Bookmark,
  Copy,
  Share2,
  Heart,
  Minus,
  Plus,
  Timer,
  RotateCcw,
  CreditCard,
  MessageCircle,
  Sparkles,
  PackageCheck,
  Gauge,
  Tag,
  BadgeCheck,
  CircleHelp,
} from 'lucide-react';
import { RecommendationsSection } from '@/components/product/recommendations-section';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';
import { apiClient } from '@/lib/api-client';
import { toUiProduct, type LiveProductApiItem } from '@/lib/live-store';

const FAQS = [
  {
    q: 'What is in the box?',
    a: 'You get the product, charging cable, user guide, and warranty card.',
  },
  {
    q: 'Can I return this product?',
    a: 'Yes, return within 7 days if the product is unused and in original condition.',
  },
  {
    q: 'How long is the warranty?',
    a: 'Most products include 1 year standard warranty unless mentioned otherwise.',
  },
  {
    q: 'Do you offer cash on delivery?',
    a: 'Yes, cash on delivery is available in most cities.',
  },
];

export default function ProductDetailPage() {
  const params = useParams();
  const id = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const router = useRouter();
  const { addToCart, trackView, browsingHistory } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [selectedImage, setSelectedImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [wishlist, setWishlist] = useState(false);
  const [emiMonths, setEmiMonths] = useState(6);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    apiClient<{ data: LiveProductApiItem }>(`/api/products/${id}`)
      .then((res) => setProduct(toUiProduct(res.data)))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (product) {
      trackView(product.name);
      const defaultVariant = product.variants?.[0] || null;
      setSelectedVariant(defaultVariant);
      setSelectedImage(defaultVariant?.image || product.image);
    }
  }, [product, trackView]);

  const currentPrice = useMemo(() => {
    if (!product) return 0;
    return product.price + (selectedVariant?.priceModifier || 0);
  }, [product, selectedVariant]);

  const oldPrice = useMemo(() => {
    if (!product?.oldPrice) return null;
    return product.oldPrice + (selectedVariant?.priceModifier || 0);
  }, [product, selectedVariant]);

  const savings = useMemo(() => {
    if (!oldPrice) return 0;
    return Math.max(0, oldPrice - currentPrice);
  }, [oldPrice, currentPrice]);

  const stockValue = useMemo(() => {
    if (product?.stock === undefined) return 100;
    return Math.max(5, Math.min(100, Math.round((product.stock / 50) * 100)));
  }, [product]);

  const emiAmount = useMemo(() => {
    return (currentPrice / emiMonths).toFixed(2);
  }, [currentPrice, emiMonths]);

  const isSpecialAction = product?.isPreOrder || product?.isPreBook;
  const actionText = product?.isPreOrder
    ? 'Pre-order Now'
    : product?.isPreBook
      ? 'Pre-book Now'
      : 'Buy Now';
  const actionColor = product?.isPreOrder
    ? 'bg-blue-600 hover:bg-blue-700'
    : product?.isPreBook
      ? 'bg-emerald-600 hover:bg-emerald-700'
      : 'bg-primary hover:bg-primary/90';

  const galleryImages = useMemo(() => {
    if (!product) return [];
    const variantImages = (product.variants || []).map((v) => v.image).filter(Boolean) as string[];
    return Array.from(new Set([product.image, ...variantImages]));
  }, [product]);

  const handleAddToCart = () => {
    if (!product) return;
    const cartItem = {
      ...product,
      price: currentPrice,
      id: `${product.id}-${selectedVariant?.sku || 'base'}`,
      image: selectedImage,
    };

    for (let i = 0; i < quantity; i += 1) {
      addToCart(cartItem);
    }

    toast({
      title: 'Added to Cart',
      description: `${quantity} item(s) added successfully.`,
    });
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push('/checkout');
  };

  const handleCopySku = async () => {
    if (!product) return;
    const sku = selectedVariant?.sku || product.baseSku;
    await navigator.clipboard.writeText(sku);
    toast({ title: 'SKU Copied', description: `${sku} copied to clipboard.` });
  };

  const handleShare = async () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
    if (!shareUrl) return;

    if (navigator.share) {
      await navigator.share({ title: product?.name, url: shareUrl });
      return;
    }

    await navigator.clipboard.writeText(shareUrl);
    toast({ title: 'Link Copied', description: 'Product link copied to clipboard.' });
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-primary">Loading product...</h1>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-primary">Product not found</h1>
        <Button asChild className="mt-4 rounded-xl">
          <Link href="/">Back to Home</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-5 md:py-10 max-w-7xl space-y-8 md:space-y-12">
      <nav className="flex items-center gap-1.5 text-[11px] sm:text-xs md:text-sm font-medium overflow-x-auto no-scrollbar whitespace-nowrap pb-1">
        <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link>
        <ChevronRight size={14} className="text-muted-foreground/40 shrink-0" />
        <Link href="/shop" className="text-muted-foreground hover:text-primary transition-colors">Shop</Link>
        <ChevronRight size={14} className="text-muted-foreground/40 shrink-0" />
        <span className="font-semibold text-foreground">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
        <div className="space-y-4">
          <div className="aspect-square bg-white rounded-xl overflow-hidden border shadow-sm group relative">
            <img
              src={selectedImage}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="eager"
            />
            <div className="absolute top-3 left-3 flex flex-wrap gap-2">
              {product.isPreOrder && (
                <Badge className="bg-blue-600 text-white rounded-full px-3 py-1 text-[10px] uppercase tracking-wider">
                  <Calendar size={11} className="mr-1" /> Pre-order
                </Badge>
              )}
              {product.isPreBook && (
                <Badge className="bg-emerald-600 text-white rounded-full px-3 py-1 text-[10px] uppercase tracking-wider">
                  <Bookmark size={11} className="mr-1" /> Pre-book
                </Badge>
              )}
            </div>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
            {galleryImages.map((img, idx) => (
              <button
                key={`${img}-${idx}`}
                onClick={() => setSelectedImage(img)}
                className={cn(
                  'aspect-square rounded-xl border overflow-hidden bg-white',
                  selectedImage === img ? 'border-primary ring-2 ring-primary/20' : 'border-muted'
                )}
              >
                <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          <div className="bg-primary/5 rounded-xl border border-primary/10 p-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-primary/70 font-black">SKU</p>
              <p className="font-black text-primary break-all">{selectedVariant?.sku || product.baseSku}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline" onClick={handleCopySku} className="rounded-xl">
                <Copy size={14} className="mr-1" /> Copy
              </Button>
              <div className="p-2 bg-white rounded-xl border border-primary/10">
                <QrCode size={28} className="text-primary" />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge className={cn('text-white rounded-full px-3 py-1 text-[10px] uppercase tracking-wider', product.isPreOrder ? 'bg-blue-600' : product.isPreBook ? 'bg-emerald-600' : 'bg-primary')}>
              {product.category}
            </Badge>
            {product.discount ? (
              <Badge variant="secondary" className="rounded-full text-[10px] uppercase tracking-wider">
                <Tag size={11} className="mr-1" /> {product.discount}% off
              </Badge>
            ) : null}
            <Badge variant="outline" className="rounded-full text-[10px] uppercase tracking-wider">
              <BadgeCheck size={11} className="mr-1 text-blue-600" /> Official Warranty
            </Badge>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black font-headline tracking-tight text-primary leading-tight">
            {product.name}
          </h1>

          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-0.5 text-yellow-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'} strokeWidth={i < Math.floor(product.rating) ? 0 : 2} />
                ))}
              </div>
              <span className="text-xs sm:text-sm text-muted-foreground font-semibold">
                {product.rating}/5 ({product.reviewsCount} reviews)
              </span>
            </div>
            <button onClick={handleShare} className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
              <Share2 size={14} /> Share
            </button>
          </div>

          <div className="flex items-end gap-3 flex-wrap">
            <p className="text-3xl md:text-4xl font-black text-primary">${currentPrice.toFixed(2)}</p>
            {oldPrice ? <p className="text-lg text-muted-foreground line-through font-bold">${oldPrice.toFixed(2)}</p> : null}
            {savings > 0 ? <p className="text-sm font-black text-emerald-600">You save ${savings.toFixed(2)}</p> : null}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 rounded-xl border bg-white">
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-black">EMI Option</p>
              <p className="text-sm font-bold text-primary">From ${emiAmount}/month</p>
              <div className="mt-2 flex gap-2 flex-wrap">
                {[3, 6, 9, 12].map((m) => (
                  <button
                    key={m}
                    onClick={() => setEmiMonths(m)}
                    className={cn('px-2 py-1 rounded-lg text-[10px] font-black border', emiMonths === m ? 'bg-primary text-white border-primary' : 'bg-white border-muted text-muted-foreground')}
                  >
                    {m}m
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3 rounded-xl border bg-white space-y-2">
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-black">Stock Status</p>
              <p className="text-sm font-bold">{product.stock !== undefined ? `${product.stock} available` : 'In stock'}</p>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div className="h-full bg-primary" style={{ width: `${stockValue}%` }} />
              </div>
            </div>
          </div>

          {product.variants?.length ? (
            <div className="space-y-2 bg-primary/5 border border-primary/10 rounded-xl p-4">
              <h3 className="text-[10px] uppercase tracking-widest text-primary/70 font-black">Choose option</h3>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <button
                    key={v.sku}
                    onClick={() => {
                      setSelectedVariant(v);
                      if (v.image) setSelectedImage(v.image);
                    }}
                    className={cn(
                      'px-3 py-2 rounded-xl border text-[11px] font-bold',
                      selectedVariant?.sku === v.sku ? 'bg-primary text-white border-primary' : 'bg-white border-muted'
                    )}
                  >
                    {v.color || v.model || v.size || 'Standard'} {v.priceModifier > 0 ? `(+$${v.priceModifier})` : ''}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <div className="flex items-center gap-3">
            <div className="flex items-center rounded-xl border overflow-hidden bg-white">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="h-10 w-10 grid place-items-center hover:bg-muted">
                <Minus size={14} />
              </button>
              <div className="h-10 w-12 grid place-items-center font-black">{quantity}</div>
              <button onClick={() => setQuantity((q) => q + 1)} className="h-10 w-10 grid place-items-center hover:bg-muted">
                <Plus size={14} />
              </button>
            </div>
            <Button
              variant="outline"
              onClick={() => setWishlist((v) => !v)}
              className={cn('rounded-xl', wishlist ? 'text-red-500 border-red-200 bg-red-50' : '')}
            >
              <Heart size={16} className={cn(wishlist ? 'fill-current' : '')} />
            </Button>
            <Button variant="outline" className="rounded-xl">Compare</Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Button onClick={handleBuyNow} className={cn('h-12 rounded-xl font-black tracking-wide text-white', actionColor)}>
              {product.isPreOrder ? <Calendar size={16} /> : product.isPreBook ? <Bookmark size={16} /> : <Zap size={16} fill="currentColor" />} {actionText}
            </Button>
            <Button onClick={handleAddToCart} variant="outline" className="h-12 rounded-xl font-black border-2 border-primary text-primary">
              <ShoppingCart size={16} /> {isSpecialAction ? 'Reserve Item' : 'Add to Cart'}
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            <div className="rounded-xl border bg-white p-3 text-xs font-semibold flex items-center gap-2"><Truck size={14} className="text-primary" /> Fast Delivery</div>
            <div className="rounded-xl border bg-white p-3 text-xs font-semibold flex items-center gap-2"><RotateCcw size={14} className="text-primary" /> 7 Day Return</div>
            <div className="rounded-xl border bg-white p-3 text-xs font-semibold flex items-center gap-2"><Shield size={14} className="text-primary" /> Secure Warranty</div>
            <div className="rounded-xl border bg-white p-3 text-xs font-semibold flex items-center gap-2"><CreditCard size={14} className="text-primary" /> EMI Available</div>
            <div className="rounded-xl border bg-white p-3 text-xs font-semibold flex items-center gap-2"><MessageCircle size={14} className="text-primary" /> Live Support</div>
            <div className="rounded-xl border bg-white p-3 text-xs font-semibold flex items-center gap-2"><Timer size={14} className="text-primary" /> Quick Checkout</div>
          </div>
        </div>
      </div>

      {product.highlights?.length ? (
        <section className="space-y-3">
          <h3 className="font-black text-sm md:text-base uppercase tracking-wide text-primary flex items-center gap-2">
            <Sparkles size={16} /> Key points
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {product.highlights.map((h, i) => (
              <div key={i} className="rounded-xl border bg-white p-3 flex gap-2 items-start">
                <Check size={14} className="text-primary mt-0.5" />
                <span className="text-xs sm:text-sm font-semibold text-neutral-700">{h}</span>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className="space-y-3">
        <h3 className="font-black text-sm md:text-base uppercase tracking-wide text-primary flex items-center gap-2">
          <CircleHelp size={16} /> FAQ
        </h3>
        <div className="space-y-2">
          {FAQS.map((item, index) => (
            <div key={item.q} className="rounded-xl border bg-white overflow-hidden">
              <button
                onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                className="w-full px-4 py-3 text-left flex items-center justify-between text-sm font-bold"
              >
                {item.q}
                <ChevronRight size={14} className={cn('transition-transform', activeFaq === index ? 'rotate-90' : '')} />
              </button>
              {activeFaq === index ? <p className="px-4 pb-4 text-sm text-muted-foreground">{item.a}</p> : null}
            </div>
          ))}
        </div>
      </section>

      <section className="mb-2">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="w-full justify-start h-auto p-1 bg-primary/5 rounded-xl border border-primary/10 overflow-x-auto no-scrollbar flex-nowrap">
            <TabsTrigger value="overview" className="rounded-xl text-[10px] md:text-xs uppercase tracking-widest">Overview</TabsTrigger>
            <TabsTrigger value="specs" className="rounded-xl text-[10px] md:text-xs uppercase tracking-widest">Specs</TabsTrigger>
            <TabsTrigger value="support" className="rounded-xl text-[10px] md:text-xs uppercase tracking-widest">Support</TabsTrigger>
            <TabsTrigger value="reviews" className="rounded-xl text-[10px] md:text-xs uppercase tracking-widest">Reviews</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="p-5 md:p-6 bg-white border border-primary/10 rounded-xl mt-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="text-base font-black text-primary">Simple overview</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
                <div className="rounded-xl bg-primary/5 border border-primary/10 p-3 text-sm font-semibold flex items-center gap-2">
                  <Gauge size={14} className="text-primary" /> Performance tuned for daily use and heavy tasks.
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="text-base font-black text-primary">Brand and factory</h4>
                <p className="text-sm text-muted-foreground">{product.manufacturerInfo || 'Made by trusted global manufacturing partners.'}</p>
                <p className="text-sm text-muted-foreground">{product.deliveryDetails || 'Delivery within 3 to 5 business days.'}</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="specs" className="p-5 md:p-6 bg-white border border-primary/10 rounded-xl mt-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {(product.specifications || []).map((spec, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-primary/5 rounded-xl border border-primary/10 gap-3">
                  <span className="text-xs font-black uppercase text-primary/70">{spec.label}</span>
                  <span className="text-sm font-semibold text-primary text-right">{spec.value}</span>
                </div>
              ))}
              {(!product.specifications || product.specifications.length === 0) ? (
                <div className="text-sm text-muted-foreground">Detailed specs will be added soon.</div>
              ) : null}
            </div>
          </TabsContent>

          <TabsContent value="support" className="p-5 md:p-6 bg-white border border-primary/10 rounded-xl mt-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl border p-4 space-y-2">
                <h4 className="font-black text-primary flex items-center gap-2"><Shield size={16} /> Warranty</h4>
                <p className="text-sm text-muted-foreground">{product.warranty || '1 year standard warranty.'}</p>
              </div>
              <div className="rounded-xl border p-4 space-y-2">
                <h4 className="font-black text-primary flex items-center gap-2"><PackageCheck size={16} /> After-sales</h4>
                <p className="text-sm text-muted-foreground">Easy replacement support and service center assistance.</p>
              </div>
              <div className="rounded-xl border p-4 space-y-2">
                <h4 className="font-black text-primary flex items-center gap-2"><Info size={16} /> Return policy</h4>
                <p className="text-sm text-muted-foreground">7 day easy return for eligible products.</p>
              </div>
              <div className="rounded-xl border p-4 space-y-2">
                <h4 className="font-black text-primary flex items-center gap-2"><Globe size={16} /> Support channel</h4>
                <p className="text-sm text-muted-foreground">Chat, call, and email support available daily.</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="reviews" className="p-5 md:p-6 bg-white border border-primary/10 rounded-xl mt-3">
            <div className="space-y-3">
              <h4 className="font-black text-primary">What customers say</h4>
              {(product.reviews || []).map((review) => (
                <div key={review.id} className="rounded-xl border p-3">
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-sm">{review.user}</p>
                    <div className="flex items-center text-yellow-500">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={12} fill={i < review.rating ? 'currentColor' : 'none'} />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">{review.comment}</p>
                </div>
              ))}
              {(!product.reviews || product.reviews.length === 0) ? (
                <p className="text-sm text-muted-foreground">No reviews yet.</p>
              ) : null}
            </div>
          </TabsContent>
        </Tabs>
      </section>

      {browsingHistory.length > 0 ? (
        <section className="rounded-xl border bg-white p-4 md:p-5">
          <h3 className="font-black text-primary text-sm md:text-base mb-3">Recently viewed</h3>
          <div className="flex flex-wrap gap-2">
            {browsingHistory.slice(0, 8).map((item) => (
              <span key={item} className="px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-xs font-semibold text-primary">
                {item}
              </span>
            ))}
          </div>
        </section>
      ) : null}

      <RecommendationsSection />

      <div className="fixed bottom-3 left-3 right-3 md:hidden z-40 bg-white/95 backdrop-blur border rounded-xl p-3 shadow-lg">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-black">Total</p>
            <p className="text-lg font-black text-primary">${(currentPrice * quantity).toFixed(2)}</p>
          </div>
          <Button onClick={handleBuyNow} className={cn('h-10 rounded-xl text-white font-black', actionColor)}>
            <ShoppingCart size={14} className="mr-1" /> Buy
          </Button>
        </div>
      </div>
    </div>
  );
}

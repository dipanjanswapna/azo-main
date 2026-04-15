
"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  ShoppingCart, 
  Search, 
  Menu, 
  X, 
  LayoutGrid, 
  List, 
  Store, 
  Home,
  User,
  ChevronRight,
  Zap,
  Clapperboard
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCart } from '@/app/lib/cart-context';
import type { Product } from '@/app/lib/products';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Badge } from '@/components/ui/badge';
import { useState, useEffect, useRef } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AuthModal } from '@/components/auth/auth-modal';
import { UserMenu } from '@/components/auth/user-menu';
import { fetchMotherCategories, fetchShopProducts, toUiProduct, type LiveMotherCategory } from '@/lib/live-store';
import { useI18n } from '@/lib/i18n';

export function Header() {
  const { totalItems, cart, updateQuantity, removeFromCart, totalPrice } = useCart();
  const { language, country, setLanguage, setCountry, t, formatPrice } = useI18n();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [searchBaseProducts, setSearchBaseProducts] = useState<Product[]>([]);
  const [motherCategories, setMotherCategories] = useState<LiveMotherCategory[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  
  const [isLoggedIn] = useState(false);

  useEffect(() => {
    Promise.all([fetchShopProducts(160), fetchMotherCategories()])
      .then(([products, categories]) => {
        setSearchBaseProducts(products.map(toUiProduct));
        setMotherCategories(categories);
      })
      .catch(() => {
        setSearchBaseProducts([]);
        setMotherCategories([]);
      });
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    }
    if (isSearchOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isSearchOpen]);

  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const filtered = searchBaseProducts.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.brand || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5);
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }, [searchQuery, searchBaseProducts]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearchOpen(false);
      router.push(`/shop?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="sticky top-0 z-[120] w-full border-b bg-white shadow-sm">
      <div className="balanced-container h-16 flex items-center justify-between gap-4">
        <div className="flex-1 flex items-center gap-6">
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6 text-primary" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] flex flex-col p-0 bg-white border-none shadow-2xl z-[200]">
                <SheetHeader className="p-6 border-b bg-primary">
                  <SheetTitle className="text-left font-headline font-black text-2xl text-white uppercase tracking-tighter">
                    ShopSync Hub
                  </SheetTitle>
                </SheetHeader>
                
                <Tabs defaultValue="menu" className="flex-1 flex flex-col overflow-hidden bg-white">
                  <TabsList className="grid w-full grid-cols-2 rounded-none bg-neutral-100 p-0 h-12 border-b">
                    <TabsTrigger 
                      value="menu" 
                      className="rounded-none data-[state=active]:bg-white data-[state=active]:text-primary border-r flex items-center gap-2 font-black text-[10px] uppercase tracking-widest"
                    >
                      <List size={14} /> Protocol
                    </TabsTrigger>
                    <TabsTrigger 
                      value="categories" 
                      className="rounded-none data-[state=active]:bg-white data-[state=active]:text-primary flex items-center gap-2 font-black text-[10px] uppercase tracking-widest"
                    >
                      <LayoutGrid size={14} /> Catalog
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="menu" className="flex-1 overflow-y-auto p-6 m-0 no-scrollbar bg-white">
                    <nav className="flex flex-col gap-4">
                      {!isLoggedIn && (
                        <AuthModal 
                          trigger={
                            <Button className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest text-[10px] rounded-xl mb-4 shadow-lg">
                              <User size={16} className="mr-2" /> Login Access
                            </Button>
                          } 
                        />
                      )}
                      <Link href="/" className="text-lg font-black uppercase hover:text-primary transition-colors flex items-center justify-between group py-2 border-b border-muted/30">
                        {t('nav.home')}
                        <ChevronRight size={18} className="text-primary" />
                      </Link>
                      <Link href="/shop" className="text-lg font-black uppercase text-primary hover:text-primary/80 transition-colors flex items-center justify-between group py-2 border-b border-muted/30">
                        {t('nav.shop')}
                        <ChevronRight size={18} className="text-primary" />
                      </Link>
                      <Link href="/shop/flashsell" className="text-lg font-black uppercase text-primary hover:text-primary/80 transition-colors flex items-center justify-between group py-2 border-b border-muted/30">
                        Flash Deals
                        <Zap size={18} className="text-primary" fill="currentColor" />
                      </Link>
                      <Link href="/studio" className="text-lg font-black uppercase text-primary hover:text-primary/80 transition-colors flex items-center justify-between group py-2 border-b border-muted/30">
                        Studio Feed
                        <Clapperboard size={18} className="text-primary" />
                      </Link>
                    </nav>
                  </TabsContent>

                  <TabsContent value="categories" className="flex-1 overflow-y-auto p-6 m-0 no-scrollbar bg-white">
                    <Accordion type="single" collapsible className="w-full">
                      {motherCategories.map((cat) => (
                        <AccordionItem value={cat.id} key={cat.id} className="border-b last:border-none">
                          <AccordionTrigger className="py-4 text-xs font-black hover:no-underline hover:text-primary uppercase tracking-widest">
                            {cat.name}
                          </AccordionTrigger>
                          <AccordionContent className="pb-4 pl-4 border-l-2 border-primary/10 ml-1">
                            <Link href={`/shop/${cat.slug}`} className="text-[10px] font-black uppercase text-primary py-3 block border-b border-muted/20">View Dynamic Page</Link>
                            {cat.categories && (
                              <div className="space-y-6 pt-4">
                                {cat.categories.map((sub) => (
                                  <div key={sub.id} className="space-y-3">
                                    <p className="text-[9px] font-black uppercase tracking-widest opacity-40 text-primary">{sub.name}</p>
                                    <div className="flex flex-col gap-1">
                                      {sub.subCategories.map((item) => (
                                        <Link key={item.id} href={`/shop/${cat.slug}?category=${encodeURIComponent(sub.slug)}&sub=${encodeURIComponent(item.slug)}`} className="text-[11px] font-bold py-2.5 block border-b border-muted/10 last:border-none text-neutral-700">{item.name}</Link>
                                      ))}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </TabsContent>
                </Tabs>
              </SheetContent>
            </Sheet>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <Link 
              href="/" 
              className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-primary hover:opacity-70 transition-all active:scale-95"
            >
              <Home size={14} /> {t('nav.home')}
            </Link>
            <Link 
              href="/shop" 
              className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-primary hover:opacity-70 transition-all active:scale-95"
            >
              <Store size={14} /> {t('nav.shop')}
            </Link>
            <Link 
              href="/shop/flashsell" 
              className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-primary hover:opacity-70 transition-all active:scale-95"
            >
              <Zap size={14} fill="currentColor" /> Flash
            </Link>
            <Link 
              href="/studio" 
              className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-primary hover:opacity-70 transition-all active:scale-95"
              title="Studio"
            >
              <Clapperboard size={14} />
            </Link>
          </nav>
        </div>

        <div className="flex-none flex justify-center">
          <Link href="/" className="group">
            <span className="font-headline font-black text-xl md:text-2xl text-primary tracking-tighter uppercase transition-transform group-hover:scale-105 inline-block">
              ShopSync
            </span>
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-end gap-1 md:gap-3">
          <div className="hidden md:flex items-center gap-2 mr-2">
            <select 
              className="text-[10px] font-black uppercase tracking-widest bg-transparent border-none outline-none cursor-pointer"
              value={country}
              onChange={(e) => setCountry(e.target.value as any)}
            >
              <option value="bd">BD (BDT)</option>
              <option value="global">Global (USD)</option>
            </select>
            <select 
              className="text-[10px] font-black uppercase tracking-widest bg-transparent border-none outline-none cursor-pointer"
              value={language}
              onChange={(e) => setLanguage(e.target.value as any)}
            >
              <option value="en">EN</option>
              <option value="bn">বংলা</option>
            </select>
          </div>

          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setIsSearchOpen(!isSearchOpen)} 
            className={`hover:bg-primary/5 transition-colors ${isSearchOpen ? 'bg-primary/10 text-primary' : ''}`}
          >
            {isSearchOpen ? <X size={22} className="text-primary" /> : <Search size={22} className="text-primary" />}
          </Button>

          <div className="hidden md:block">
            {isLoggedIn ? (
              <UserMenu />
            ) : (
              <AuthModal 
                trigger={
                  <Button variant="ghost" size="icon" className="hover:bg-primary/5">
                    <User size={22} className="text-primary" />
                  </Button>
                } 
              />
            )}
          </div>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="relative hover:bg-primary/5">
                <ShoppingCart size={22} className="text-primary" />
                {totalItems > 0 && (
                  <Badge className="absolute -top-1 -right-1 px-1.5 min-w-[18px] h-4.5 flex items-center justify-center bg-primary text-white border-none text-[10px] font-black">
                    {totalItems}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-md flex flex-col p-0 bg-white shadow-2xl border-none z-[200]">
              <div className="p-6 border-b bg-white">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2 text-2xl text-primary uppercase font-black tracking-tighter">
                    <ShoppingCart /> Inventory Cart
                  </SheetTitle>
                </SheetHeader>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-neutral-50/50">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                    <div className="bg-white p-6 rounded-full text-primary/40 shadow-sm">
                      <ShoppingCart size={48} />
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Empty Inventory</p>
                    <Button asChild variant="outline" className="border-primary text-primary rounded-xl px-8 font-black uppercase text-[10px] tracking-widest hover:bg-primary/5"><Link href="/shop">Start Browsing</Link></Button>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="flex gap-4 p-3 bg-white rounded-xl border border-primary/10 shadow-sm">
                      <div className="h-16 w-16 shrink-0 rounded-xl bg-neutral-100 overflow-hidden border">
                        <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-black text-xs truncate uppercase tracking-tighter leading-tight">{item.name}</h4>
                        <p className="text-primary font-black text-sm mt-1">{formatPrice(item.price)}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <button onClick={() => updateQuantity(item.id, -1)} className="w-7 h-7 rounded-lg bg-neutral-100 border border-primary/5 text-primary flex items-center justify-center font-black transition-colors hover:bg-primary/10">-</button>
                          <span className="text-xs font-black w-4 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="w-7 h-7 rounded-lg bg-neutral-100 border border-primary/5 text-primary flex items-center justify-center font-black transition-colors hover:bg-primary/10">+</button>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="text-destructive h-8 w-8 hover:bg-destructive/10" onClick={() => removeFromCart(item.id)}>
                        <X size={16} />
                      </Button>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 bg-white border-t space-y-4 shadow-2xl">
                  <div className="flex justify-between items-center px-2">
                    <span className="text-muted-foreground font-black uppercase tracking-widest text-[9px]">Total Payable Sum</span>
                    <span className="font-black text-2xl text-primary tracking-tighter">{formatPrice(totalPrice)}</span>
                  </div>
                  <Button asChild className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-black rounded-xl uppercase tracking-widest text-[10px] shadow-lg shadow-primary/20 transition-transform active:scale-95">
                    <Link href="/checkout">Checkout Now</Link>
                  </Button>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {isSearchOpen && (
        <div 
          ref={searchRef}
          className="absolute top-full left-0 w-full bg-white shadow-2xl border-b animate-in slide-in-from-top-4 duration-300 z-[110]"
        >
          <div className="balanced-container py-8 md:py-12 space-y-6 bg-white">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Input 
                placeholder="Search premium tech products, brands, categories..." 
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-14 h-14 md:h-16 bg-neutral-50 border-none rounded-2xl focus-visible:ring-primary font-black uppercase text-sm md:text-lg tracking-tight placeholder:opacity-50"
              />
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-primary" size={24} />
              {searchQuery && (
                <button 
                  type="button" 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <X size={20} />
                </button>
              )}
            </form>

            {suggestions.length > 0 && (
              <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest px-1">Top Protocol Matches</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {suggestions.map((p) => (
                    <Link 
                      key={p.id} 
                      href={`/products/${p.id}`}
                      onClick={() => setIsSearchOpen(false)}
                      className="group flex items-center gap-4 p-3 bg-white border border-primary/10 rounded-2xl hover:border-primary hover:shadow-md transition-all"
                    >
                      <div className="w-14 h-14 rounded-xl overflow-hidden bg-neutral-100 shrink-0 border">
                        <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-[10px] font-black uppercase truncate group-hover:text-primary transition-colors tracking-tight">{p.name}</h4>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[9px] font-bold text-muted-foreground uppercase">{p.brand}</span>
                          <span className="text-[9px] font-black text-primary">${p.price}</span>
                        </div>
                      </div>
                      <ChevronRight size={14} className="text-primary opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

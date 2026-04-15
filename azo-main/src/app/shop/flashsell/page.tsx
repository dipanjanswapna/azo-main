"use client";

import { useState, useMemo, useCallback, Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { FilterSidebar, type FilterState, type MotherCategory } from "@/components/shop/filter-sidebar";
import { ProductCard } from "@/components/home/product-card";
import { type Product } from "@/app/lib/products";
import { Button } from "@/components/ui/button";
import { Filter, ChevronRight, RotateCcw, Zap } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Autoplay from "embla-carousel-autoplay";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { fetchMotherCategories, fetchShopProducts, toUiProduct, type LiveMotherCategory } from "@/lib/live-store";

function FlashSaleHero({ categories }: { categories: LiveMotherCategory[] }) {
  const plugin = useMemo(() => [Autoplay({ delay: 4000, stopOnInteraction: false })], []);
  const banners = categories.map((cat) => ({
    slug: cat.slug,
    name: cat.name,
    image: cat.bannerImage || cat.image || `https://picsum.photos/seed/flash-${cat.slug}/1200/400`,
  }));

  if (!banners.length) return null;

  return (
    <div className="relative group w-full overflow-hidden rounded-2xl border-2 border-primary/20 shadow-xl bg-white mb-10">
      <div className="absolute top-4 left-4 z-20">
        <Badge className="bg-primary text-white text-xs md:text-sm px-6 py-2 rounded-full font-black uppercase tracking-widest flex items-center gap-2 shadow-lg">
          <Zap size={16} fill="currentColor" /> Global Flash Protocol
        </Badge>
      </div>
      <Carousel plugins={plugin} className="w-full" opts={{ loop: true }}>
        <CarouselContent className="-ml-0">
          {banners.map((banner) => (
            <CarouselItem key={banner.slug} className="pl-0">
              <div className="relative aspect-[12/4] md:aspect-[12/3] w-full">
                <img src={banner.image} alt={banner.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
                  <p className="text-white font-black uppercase tracking-tighter text-xl md:text-3xl">
                    {banner.name} <span className="text-primary">Exclusive Flash</span>
                  </p>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}

function FlashSaleContent() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categoriesTree, setCategoriesTree] = useState<LiveMotherCategory[]>([]);
  const ITEMS_PER_PAGE = 32;

  useEffect(() => {
    Promise.all([fetchShopProducts(180), fetchMotherCategories()])
      .then(([shopProducts, tree]) => {
        setProducts(shopProducts.map(toUiProduct));
        setCategoriesTree(tree);
      })
      .catch(() => {
        setProducts([]);
        setCategoriesTree([]);
      });
  }, []);

  const initialFilters = useMemo(() => {
    const minPrice = Number(searchParams.get("minPrice")) || 0;
    const maxPrice = Number(searchParams.get("maxPrice")) || 5000;
    const categories: Record<string, string[]> = {};
    const motherCats = searchParams.get("mother")?.split(",").filter(Boolean) || [];
    const mainCats = searchParams.get("category")?.split(",").filter(Boolean) || [];
    const subCats = searchParams.get("sub")?.split(",").filter(Boolean) || [];
    const brands = searchParams.get("brand")?.split(",").filter(Boolean) || [];
    if (motherCats.length) categories["Mother Category"] = motherCats;
    if (mainCats.length) categories["Categories"] = mainCats;
    if (subCats.length) categories["Sub Category"] = subCats;
    if (brands.length) categories["Brand"] = brands;
    return { priceRange: [minPrice, maxPrice], categories };
  }, [searchParams]);

  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (!product.discount || product.discount <= 0) return false;
      const inPriceRange = product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1];
      if (!inPriceRange) return false;

      for (const [section, values] of Object.entries(filters.categories)) {
        if (!values.length) continue;
        const mainCat = categoriesTree.flatMap((m) => m.categories).find((c) => c.name === product.category);
        const motherCat = categoriesTree.find((m) => m.id === mainCat?.motherCategoryId);
        const subCat = mainCat?.subCategories.find((s) => s.name === product.subCategory);
        if (section === "Mother Category" && !values.includes(motherCat?.slug || "")) return false;
        if (section === "Categories" && !values.includes(mainCat?.slug || "")) return false;
        if (section === "Sub Category" && !values.includes(subCat?.slug || "")) return false;
        if (section === "Brand" && !values.includes(product.brand || "")) return false;
      }
      return true;
    });
  }, [filters, products, categoriesTree]);

  const displayProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const handleFilterChange = useCallback((newFilters: FilterState) => {
    setFilters(newFilters);
    setCurrentPage(1);
  }, []);

  const handleResetFilters = () => {
    setFilters({ priceRange: [0, 5000], categories: {} });
    setCurrentPage(1);
  };

  return (
    <div className="balanced-container py-8 md:py-12">
      <nav className="flex items-center gap-2 mb-8 text-[10px] md:text-xs font-black uppercase tracking-widest overflow-x-auto no-scrollbar whitespace-nowrap">
        <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link>
        <ChevronRight size={12} className="text-muted-foreground/40 shrink-0" />
        <Link href="/shop" className="text-muted-foreground hover:text-primary transition-colors">Shop</Link>
        <ChevronRight size={12} className="text-muted-foreground/40 shrink-0" />
        <span className="text-primary">Flash Sale Hub</span>
      </nav>

      <FlashSaleHero categories={categoriesTree} />

      <div className="flex flex-col md:flex-row gap-8 lg:gap-12 items-start">
        <aside className="hidden md:block w-64 lg:w-72 sticky top-28 h-[calc(100vh-140px)] shrink-0">
          <FilterSidebar onFilterChange={handleFilterChange} initialFilters={filters} dynamicTree={categoriesTree as MotherCategory[]} />
        </aside>

        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-8 bg-primary rounded-full" />
                <h1 className="text-2xl md:text-4xl font-black font-headline uppercase tracking-tighter text-primary">Hot Deals</h1>
              </div>
              <p className="text-[10px] md:text-xs font-black text-muted-foreground uppercase tracking-[0.2em] ml-4">
                {filteredProducts.length} Premium Offers Detected
              </p>
            </div>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="md:hidden border-primary/20 text-primary font-black rounded-xl h-12 px-6 gap-2 text-[10px] uppercase tracking-widest shadow-lg bg-white">
                  <Filter size={14} /> Filter Offers
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-[300px] border-none z-[200]">
                <FilterSidebar onFilterChange={handleFilterChange} initialFilters={filters} dynamicTree={categoriesTree as MotherCategory[]} className="rounded-none border-none shadow-none" />
              </SheetContent>
            </Sheet>
          </div>

          {displayProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {displayProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center space-y-4 bg-neutral-50 rounded-3xl border-2 border-dashed border-primary/20">
              <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <Zap className="text-primary/20" size={40} />
              </div>
              <h3 className="text-lg font-black uppercase text-primary tracking-tighter">No active flash deals match filters</h3>
              <Button onClick={handleResetFilters} variant="outline" className="rounded-xl border-primary text-primary font-black uppercase text-[10px] tracking-widest">
                <RotateCcw size={14} className="mr-2" /> Reset All Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function FlashSalePage() {
  return (
    <Suspense fallback={<div className="balanced-container py-20 text-center"><div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" /></div>}>
      <FlashSaleContent />
    </Suspense>
  );
}

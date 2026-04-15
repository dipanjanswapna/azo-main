
"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { type CarouselApi } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface ShopHeroCarouselProps {
  category?: string;
  customBanners?: { desktop: string; mobile: string }[];
}

const CATEGORY_BANNERS: Record<string, { desktop: string; mobile: string }[]> = {
  laptop: [
    { desktop: "https://picsum.photos/seed/laptop-hero-1/1200/400", mobile: "https://picsum.photos/seed/laptop-hero-1m/600/300" },
    { desktop: "https://picsum.photos/seed/laptop-hero-2/1200/400", mobile: "https://picsum.photos/seed/laptop-hero-2m/600/300" }
  ],
  audio: [
    { desktop: "https://picsum.photos/seed/audio-hero-1/1200/400", mobile: "https://picsum.photos/seed/audio-hero-1m/600/300" },
    { desktop: "https://picsum.photos/seed/audio-hero-2/1200/400", mobile: "https://picsum.photos/seed/audio-hero-2m/600/300" }
  ],
  desktop: [
    { desktop: "https://picsum.photos/seed/pc-hero-1/1200/400", mobile: "https://picsum.photos/seed/pc-hero-1m/600/300" },
    { desktop: "https://picsum.photos/seed/pc-hero-2/1200/400", mobile: "https://picsum.photos/seed/pc-hero-2m/600/300" }
  ],
  gaming: [
    { desktop: "https://picsum.photos/seed/gaming-hero-1/1200/400", mobile: "https://picsum.photos/seed/gaming-hero-1m/600/300" },
    { desktop: "https://picsum.photos/seed/gaming-hero-2/1200/400", mobile: "https://picsum.photos/seed/gaming-hero-2m/600/300" }
  ],
  default: [
    { desktop: "https://picsum.photos/seed/shop-gen-1/1200/400", mobile: "https://picsum.photos/seed/shop-gen-1m/600/300" },
    { desktop: "https://picsum.photos/seed/shop-gen-2/1200/400", mobile: "https://picsum.photos/seed/shop-gen-2m/600/300" }
  ]
};

export function ShopHeroCarousel({ category, customBanners }: ShopHeroCarouselProps) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [fetchedBanners, setFetchedBanners] = React.useState<{desktop: string; mobile: string; link?: string}[]>([]);
  
  React.useEffect(() => {
    if (category) {
      import('@/lib/api-client').then(({ apiClient }) => {
        apiClient<{ data: any[] }>(`/api/home/banners?placement=mother-category-${category}`)
          .then(res => {
             if (res.data && res.data.length > 0) {
                setFetchedBanners(res.data.map(b => ({
                  desktop: b.imageUrl,
                  mobile: b.mobileImage || b.imageUrl,
                  link: b.buttonLink
                })));
             }
          }).catch(() => {});
      });
    }
  }, [category]);

  const banners = React.useMemo(() => {
    if (fetchedBanners.length > 0) return fetchedBanners;
    if (customBanners?.length) return customBanners;
    return CATEGORY_BANNERS[category?.toLowerCase() || 'default'] || CATEGORY_BANNERS.default;
  }, [category, customBanners, fetchedBanners]);

  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  React.useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => setCurrent(api.selectedScrollSnap()));
  }, [api]);

  return (
    <div className="relative group w-full overflow-hidden rounded-2xl border border-neutral-100 shadow-xl bg-white">
      <Carousel
        setApi={setApi}
        plugins={[plugin.current]}
        className="w-full"
        opts={{ loop: true }}
      >
        <CarouselContent className="-ml-0">
          {banners.map((banner: any, index) => {
            const content = (
              <picture>
                <source media="(max-width: 768px)" srcSet={banner.mobile} />
                <img
                  src={banner.desktop}
                  alt={`Shop Campaign ${index + 1}`}
                  className="w-full aspect-[12/4] md:aspect-[12/4] object-cover transition-transform duration-1000 group-hover:scale-[1.02]"
                />
              </picture>
            );
            return (
              <CarouselItem key={index} className="pl-0">
                {banner.link ? (
                  <Link href={banner.link} className="block w-full">{content}</Link>
                ) : (
                  content
                )}
              </CarouselItem>
            );
          })}
        </CarouselContent>
        
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5">
          {banners.map((_, index) => (
            <button
              key={index}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                index === current ? "w-8 bg-primary shadow-lg" : "w-2 bg-white/60 shadow-sm"
              )}
              onClick={() => api?.scrollTo(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </Carousel>
    </div>
  );
}

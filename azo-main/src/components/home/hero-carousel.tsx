
"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { type CarouselApi } from "@/components/ui/carousel";

import { useEffect, useState, useRef } from "react";
import { apiClient } from "@/lib/api-client";

interface Banner {
  id: string;
  desktopImage?: string;
  imageUrl: string;
  mobileImage?: string;
  linkUrl?: string;
  buttonLink?: string;
}

export function HeroCarousel() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient<{ data: Banner[] }>("/api/home/banners")
      .then(res => setBanners(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const plugin = useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  if (loading) return <div className="w-full h-[450px] bg-neutral-100 rounded-xl animate-pulse my-6" />;
  if (!banners || banners.length === 0) return null;

  return (
    <div className="relative group my-6">
      <Carousel
        setApi={setApi}
        plugins={[plugin.current]}
        className="w-full overflow-hidden rounded-xl shadow-soft"
        opts={{
          loop: true,
        }}
      >
        <CarouselContent className="-ml-0">
          {banners.map((banner) => (
            <CarouselItem key={banner.id} className="pl-0">
              <Link href={banner.linkUrl || banner.buttonLink || "/shop"} className="block w-full">
                <picture>
                  <source media="(max-width: 768px)" srcSet={banner.mobileImage || banner.imageUrl} />
                  <img
                    src={banner.imageUrl || banner.desktopImage}
                    alt={`Campaign Banner ${banner.id}`}
                    className="w-full h-auto object-cover transition-transform duration-700 hover:scale-[1.02] max-h-[450px]"
                  />
                </picture>
              </Link>
            </CarouselItem>
          ))}
        </CarouselContent>
        
        {/* Navigation Arrows */}
        <div className="hidden md:block opacity-0 group-hover:opacity-100 transition-opacity">
          <CarouselPrevious className="left-4 bg-white hover:bg-neutral-100 border-none shadow-md text-primary" />
          <CarouselNext className="right-4 bg-white hover:bg-neutral-100 border-none shadow-md text-primary" />
        </div>

        {/* Dots Indicator */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
          {banners.map((_, index) => (
            <button
              key={index}
              className={`h-1.5 transition-all duration-300 rounded-full ${
                index === current ? "w-6 bg-primary" : "w-1.5 bg-white shadow-sm"
              }`}
              onClick={() => api?.scrollTo(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </Carousel>
    </div>
  );
}

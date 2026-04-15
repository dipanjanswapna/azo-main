"use client";

import Link from 'next/link';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/card';

const BRANDS = [
  { name: 'Xiaomi', logo: 'https://picsum.photos/seed/xiaomi/200/100' },
  { name: 'UGREEN', logo: 'https://picsum.photos/seed/ugreen/200/100' },
  { name: 'SoundPEATS', logo: 'https://picsum.photos/seed/soundpeats/200/100' },
  { name: 'Samsung', logo: 'https://picsum.photos/seed/samsung/200/100' },
  { name: 'Realme', logo: 'https://picsum.photos/seed/realme/200/100' },
  { name: 'QCY', logo: 'https://picsum.photos/seed/qcy/200/100' },
  { name: 'OnePlus', logo: 'https://picsum.photos/seed/oneplus/200/100' },
  { name: 'Jisulife', logo: 'https://picsum.photos/seed/jisulife/200/100' },
];

export function BrandSection() {
  return (
    <section className="py-8 md:py-12 relative">
      {/* Pink Brand Badge - Replaces the old red badge */}
      <div className="absolute top-4 md:top-8 left-2 md:left-4 z-10">
        <div className="bg-primary text-white px-4 md:px-6 py-1.5 md:py-2 rounded-full font-bold text-sm md:text-lg shadow-lg uppercase tracking-tight">
          Shop by Brands
        </div>
      </div>

      {/* Main Container */}
      <div className="border border-neutral-200 rounded-[1.5rem] md:rounded-[2rem] p-4 md:p-10 pt-14 md:pt-16 bg-white shadow-sm overflow-hidden">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 md:gap-4">
          {BRANDS.map((brand) => (
            <Link 
              key={brand.name} 
              href={`/brands/${brand.name.toLowerCase()}`}
              className="group"
            >
              <Card className="aspect-[2/1] flex items-center justify-center p-2 rounded-lg md:rounded-xl border-neutral-200 group-hover:border-primary group-hover:shadow-md transition-all duration-300 overflow-hidden bg-white">
                <img 
                  src={brand.logo} 
                  alt={brand.name} 
                  className="max-w-full max-h-full object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                />
              </Card>
            </Link>
          ))}
        </div>

        {/* See All Brands Button */}
        <div className="flex justify-center md:justify-end mt-6 md:mt-8">
          <Link 
            href="/brands" 
            className="bg-black text-white px-5 md:px-6 py-2 md:py-2.5 rounded-full font-bold text-xs md:text-sm flex items-center gap-2 hover:bg-neutral-800 transition-colors shadow-lg active:scale-95 transition-transform"
          >
            See all brands <ArrowRight size={14} className="md:w-4 md:h-4" strokeWidth={3} />
          </Link>
        </div>
      </div>
    </section>
  );
}

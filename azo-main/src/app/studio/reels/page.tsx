
"use client";

import { REELS } from '@/app/lib/studio-data';
import { ReelItem } from '@/components/studio/reel-item';
import { ArrowLeft, Search, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ReelsPage() {
  return (
    <div className="bg-black/95 fixed inset-0 z-[150] flex flex-col overflow-hidden">
      {/* Dynamic Header */}
      <div className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between z-50 bg-gradient-to-b from-black via-black/60 to-transparent">
        <div className="flex items-center gap-4">
          <Link href="/studio">
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 rounded-full transition-all">
              <ArrowLeft size={28} />
            </Button>
          </Link>
          <h1 className="text-white font-black uppercase tracking-tighter text-2xl hidden sm:block">Studio Reels</h1>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 rounded-full">
            <Search size={24} />
          </Button>
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 rounded-full">
            <Camera size={24} />
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar snap-y snap-mandatory scroll-smooth bg-black">
        {REELS.map((reel) => (
          <section key={reel.id} className="h-screen w-full snap-start snap-always relative flex items-center justify-center p-0 md:p-4 lg:py-6">
            {/* Standardized Mobile Frame for All Devices */}
            <div className="h-full w-full max-w-[450px] md:aspect-[9/16] relative overflow-hidden md:rounded-xl shadow-[0_0_80px_rgba(0,0,0,0.8)] border border-white/5">
              <ReelItem reel={reel} />
            </div>
          </section>
        ))}
      </div>
      
      {/* Desktop/Tablet side navigation hint */}
      <div className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 flex-col gap-8 text-white/40 font-black uppercase tracking-widest text-[10px] [writing-mode:vertical-lr] rotate-180">
        <span>Infinite Scroll Protocol</span>
        <div className="h-20 w-px bg-white/20 mx-auto" />
        <span>Studio v2.0</span>
      </div>

      <div className="md:hidden absolute bottom-0 left-0 right-0 h-20 flex items-center justify-around bg-gradient-to-t from-black via-black/80 to-transparent z-50 px-8">
        <Link href="/studio" className="text-white/60 font-black uppercase text-[10px] tracking-widest hover:text-white transition-colors">For You</Link>
        <div className="w-16 h-1.5 bg-white rounded-full mt-auto mb-4" />
        <span className="text-white font-black uppercase text-[10px] tracking-widest">Following</span>
      </div>
    </div>
  );
}

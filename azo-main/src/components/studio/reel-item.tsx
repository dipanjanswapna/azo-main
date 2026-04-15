
"use client";

import { useState } from 'react';
import { StudioReel } from '@/app/lib/studio-data';
import { PRODUCTS } from '@/app/lib/products';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  MoreVertical, 
  Music2, 
  ShoppingBag,
  Plus,
  UserPlus,
  UserCheck
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export function ReelItem({ reel }: { reel: StudioReel }) {
  const { toast } = useToast();
  const [isFollowing, setIsFollowing] = useState(reel.user.isFollowing || reel.user.isFriend);
  const mentionedProduct = PRODUCTS.find(p => p.id === reel.mentionedProductId);

  const handleFollow = () => {
    const nextState = !isFollowing;
    setIsFollowing(nextState);
    toast({
      title: nextState ? "Following Creator" : "Unfollowed",
      description: nextState 
        ? `Added ${reel.user.name} to your sync feed.` 
        : `Removed ${reel.user.name} from sync.`,
    });
  };

  return (
    <div className="relative h-full w-full bg-black md:rounded-xl overflow-hidden group shadow-2xl flex flex-col items-center justify-center">
      {/* Background Media Container */}
      <div className="absolute inset-0 z-0">
        <img 
          src={reel.videoUrl} 
          alt="Reel content" 
          className="h-full w-full object-cover opacity-90 transition-transform duration-[10s] group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/90" />
      </div>

      <div className="absolute top-6 left-6 right-6 flex items-center justify-between text-white z-20">
        <div className="flex items-center gap-2 bg-black/20 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          <h3 className="font-black uppercase tracking-tighter text-sm">Live Reel</h3>
        </div>
        <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 rounded-full bg-black/20 backdrop-blur-md">
          <MoreVertical size={24} />
        </Button>
      </div>

      <div className="absolute right-4 bottom-28 flex flex-col items-center gap-6 z-20">
        <div className="flex flex-col items-center gap-1">
          <Button size="icon" className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-xl hover:bg-primary transition-all group/btn border border-white/20 shadow-2xl">
            <Heart size={24} className="group-hover/btn:fill-white group-hover/btn:scale-110 transition-transform" />
          </Button>
          <span className="text-[10px] font-black text-white uppercase tracking-tighter drop-shadow-lg">{(reel.stats.likes / 1000).toFixed(1)}k</span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <Button size="icon" className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-xl hover:bg-white/20 transition-all border border-white/20 shadow-2xl">
            <MessageCircle size={24} />
          </Button>
          <span className="text-[10px] font-black text-white uppercase tracking-tighter drop-shadow-lg">{reel.stats.comments}</span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <Button size="icon" className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-xl hover:bg-white/20 transition-all border border-white/20 shadow-2xl">
            <Share2 size={24} />
          </Button>
          <span className="text-[10px] font-black text-white uppercase tracking-tighter drop-shadow-lg">{reel.stats.shares}</span>
        </div>
        
        <div className="w-12 h-12 rounded-xl bg-primary border-2 border-white/40 overflow-hidden shadow-2xl flex items-center justify-center animate-spin-slow">
           <Music2 size={20} className="text-white" />
        </div>
      </div>

      <div className="absolute bottom-6 left-6 right-20 space-y-4 z-20">
        <div className="flex items-center gap-3">
          <div className="relative cursor-pointer group/avatar" onClick={handleFollow}>
            <Avatar className="w-12 h-12 border-2 border-primary shadow-xl ring-4 ring-black/20">
              <AvatarImage src={reel.user.avatar} />
              <AvatarFallback>{reel.user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className={cn(
              "absolute -bottom-1 -right-1 rounded-full p-1 border-2 border-black transition-all shadow-lg",
              isFollowing ? "bg-white text-primary" : "bg-primary text-white"
            )}>
              {isFollowing ? <UserCheck size={10} strokeWidth={4} /> : <Plus size={10} strokeWidth={4} />}
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-white font-black uppercase tracking-tight truncate max-w-[140px] drop-shadow-md">{reel.user.name}</span>
            <span className="text-white/60 text-[8px] font-black uppercase tracking-[0.2em]">Verified Creator</span>
          </div>
          <Button 
            size="sm" 
            variant="outline" 
            onClick={handleFollow}
            className={cn(
              "h-8 px-4 rounded-full text-[10px] font-black uppercase tracking-widest transition-all backdrop-blur-md shadow-lg",
              isFollowing 
                ? "bg-white/10 border-white/40 text-white" 
                : "bg-white border-white text-black hover:bg-white/90"
            )}
          >
            {isFollowing ? 'Following' : 'Follow'}
          </Button>
        </div>

        <p className="text-white text-sm line-clamp-2 leading-relaxed font-medium drop-shadow-lg">
          {reel.description}
        </p>

        {mentionedProduct && (
          <Link 
            href={`/products/${mentionedProduct.id}`}
            className="flex items-center gap-4 bg-white/15 backdrop-blur-2xl border border-white/20 p-2.5 rounded-2xl group/link hover:bg-white/25 transition-all shadow-2xl"
          >
            <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 overflow-hidden shrink-0 shadow-inner">
              <img src={mentionedProduct.image} alt={mentionedProduct.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[9px] font-black text-primary uppercase tracking-[0.3em] mb-0.5 drop-shadow-sm">Linked SKU</p>
              <h4 className="text-[11px] font-black text-white truncate uppercase tracking-tight">{mentionedProduct.name}</h4>
            </div>
            <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center shrink-0 shadow-2xl group-hover/link:scale-110 transition-transform">
              <ShoppingBag size={16} />
            </div>
          </Link>
        )}
      </div>
    </div>
  );
}

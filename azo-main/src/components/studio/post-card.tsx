
"use client";

import { useState } from 'react';
import { StudioPost } from '@/app/lib/studio-data';
import { PRODUCTS } from '@/app/lib/products';
import { Card, CardContent, CardHeader, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { 
  MessageCircle, 
  Share2, 
  MoreHorizontal, 
  CheckCircle2, 
  ThumbsUp,
  ChevronRight,
  ShoppingBag,
  UserPlus,
  UserCheck,
  Users
} from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ReactionPicker } from './reaction-picker';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export function PostCard({ post }: { post: StudioPost }) {
  const [userReaction, setUserReaction] = useState<string | null>(null);
  const [showPicker, setShowPicker] = useState(false);
  const [isFollowing, setIsFollowing] = useState(post.user.isFollowing || post.user.isFriend);
  const { toast } = useToast();

  const mentionedProduct = post.mentionedProductId 
    ? PRODUCTS.find(p => p.id === post.mentionedProductId) 
    : null;

  const handleReact = (emoji: string) => {
    setUserReaction(emoji);
    setShowPicker(false);
    toast({
      title: "Reaction Synchronized",
      description: `Your ${emoji} reaction has been applied.`,
    });
  };

  const handleFollow = () => {
    const nextState = !isFollowing;
    setIsFollowing(nextState);
    toast({
      title: nextState ? "Following User" : "Unfollowed",
      description: nextState 
        ? `You are now following ${post.user.name}.` 
        : `Unfollowed ${post.user.name}.`,
    });
  };

  return (
    <Card className="border-none shadow-xl rounded-xl overflow-hidden bg-white mb-6 animate-in fade-in duration-700">
      <CardHeader className="p-4 flex flex-row items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar className="w-10 h-10 border-2 border-primary/10 ring-2 ring-transparent hover:ring-primary/20 transition-all cursor-pointer">
            <AvatarImage src={post.user.avatar} />
            <AvatarFallback>{post.user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-black uppercase tracking-tight hover:text-primary transition-colors cursor-pointer">{post.user.name}</span>
              {post.user.isVerified && <CheckCircle2 size={14} className="text-blue-500 fill-blue-500 text-white" />}
              
              <button 
                onClick={handleFollow}
                className={cn(
                  "ml-2 text-[10px] font-black uppercase flex items-center gap-1 transition-all px-2 py-0.5 rounded-full",
                  isFollowing 
                    ? "text-primary bg-primary/5" 
                    : "text-blue-600 hover:bg-blue-50"
                )}
              >
                {post.user.isFriend ? (
                  <><Users size={10} strokeWidth={3} /> Friends</>
                ) : isFollowing ? (
                  <><UserCheck size={10} strokeWidth={3} /> Following</>
                ) : (
                  <><UserPlus size={10} strokeWidth={3} /> Follow</>
                )}
              </button>
            </div>
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{post.timestamp}</span>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="rounded-full hover:bg-neutral-100">
          <MoreHorizontal size={20} />
        </Button>
      </CardHeader>

      <CardContent className="p-0">
        <div className="px-4 pb-4">
          <p className="text-sm md:text-base leading-relaxed text-neutral-800 font-medium">
            {post.content}
          </p>
        </div>
        
        <div className="relative aspect-square w-full bg-neutral-100 group overflow-hidden">
          <img 
            src={post.mediaUrl} 
            alt="Studio Media" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          
          {mentionedProduct && (
            <Link 
              href={`/products/${mentionedProduct.id}`}
              className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-xl p-3 flex items-center gap-3 shadow-2xl border border-white/20 animate-in slide-in-from-bottom-6 duration-1000"
            >
              <div className="w-14 h-14 rounded-xl bg-neutral-100 overflow-hidden shrink-0 border-2 border-primary/10">
                <img src={mentionedProduct.image} alt={mentionedProduct.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-1">
                   <div className="bg-primary/10 text-primary p-1 rounded-lg">
                     <ShoppingBag size={10} />
                   </div>
                   <p className="text-[9px] font-black uppercase text-primary tracking-widest">Featured Hardware</p>
                </div>
                <h4 className="text-[11px] font-black uppercase truncate tracking-tighter leading-tight text-neutral-800">{mentionedProduct.name}</h4>
                <p className="text-xs font-black text-primary mt-0.5">${mentionedProduct.price}</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center shrink-0 shadow-lg group/btn hover:scale-110 transition-transform">
                <ChevronRight size={18} strokeWidth={3} />
              </div>
            </Link>
          )}
        </div>
      </CardContent>

      <CardFooter className="flex flex-col p-4 space-y-4">
        <div className="flex items-center justify-between w-full border-b border-neutral-100 pb-4 px-1">
          <div className="flex items-center gap-1.5 group cursor-pointer">
            <div className="flex -space-x-1.5">
              {post.topReactions?.map((emoji, i) => (
                <div key={i} className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-[12px] border-2 border-white shadow-md z-[10] transition-transform hover:-translate-y-0.5">
                  {emoji}
                </div>
              ))}
            </div>
            <span className="text-[10px] font-black text-muted-foreground uppercase tracking-tight group-hover:text-primary transition-colors">
              {userReaction ? post.stats.reactions + 1 : post.stats.reactions} Synchronized Reactions
            </span>
          </div>
          <div className="flex items-center gap-3 text-[10px] font-black text-muted-foreground uppercase tracking-widest">
            <span className="hover:text-primary transition-colors cursor-pointer">{post.stats.comments} Comments</span>
            <span className="hover:text-primary transition-colors cursor-pointer">{post.stats.shares} Shares</span>
          </div>
        </div>

        <div className="flex items-center justify-between w-full">
          <Popover open={showPicker} onOpenChange={setShowPicker}>
            <PopoverTrigger asChild>
              <Button 
                variant="ghost" 
                className={cn(
                  "flex items-center gap-2 rounded-xl h-11 px-4 transition-all duration-300",
                  userReaction ? "text-primary bg-primary/5" : "text-neutral-500 hover:bg-neutral-100"
                )}
                onMouseEnter={() => setShowPicker(true)}
              >
                {userReaction ? (
                  <span className="text-2xl animate-in zoom-in-150 duration-500 drop-shadow-sm">{userReaction}</span>
                ) : (
                  <ThumbsUp size={20} className="group-hover:scale-110 transition-transform" />
                )}
                <span className="text-[11px] font-black uppercase tracking-widest">
                  {userReaction ? "Active" : "React"}
                </span>
              </Button>
            </PopoverTrigger>
            <PopoverContent 
              className="w-auto p-0 border-none bg-transparent shadow-none mb-3" 
              side="top" 
              align="start"
              onMouseLeave={() => setShowPicker(false)}
            >
              <ReactionPicker onReact={handleReact} />
            </PopoverContent>
          </Popover>

          <Button variant="ghost" className="flex items-center gap-2 rounded-xl h-11 px-4 text-neutral-500 hover:bg-neutral-100 group transition-all">
            <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
            <span className="text-[11px] font-black uppercase tracking-widest">Comment</span>
          </Button>

          <Button variant="ghost" className="flex items-center gap-2 rounded-xl h-11 px-4 text-neutral-500 hover:bg-neutral-100 group transition-all">
            <Share2 size={20} className="group-hover:scale-110 transition-transform" />
            <span className="text-[11px] font-black uppercase tracking-widest">Share</span>
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}

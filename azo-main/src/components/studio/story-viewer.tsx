
"use client";

import { useState, useEffect } from 'react';
import { StudioStory } from '@/app/lib/studio-data';
import { X, ChevronLeft, ChevronRight, MoreHorizontal, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface StoryViewerProps {
  stories: StudioStory[];
  initialIndex: number;
  isOpen: boolean;
  onClose: () => void;
}

export function StoryViewer({ stories, initialIndex, isOpen, onClose }: StoryViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [progress, setProgress] = useState(0);

  const currentStory = stories[currentIndex];

  useEffect(() => {
    if (!isOpen) return;
    setCurrentIndex(initialIndex);
    setProgress(0);
  }, [isOpen, initialIndex]);

  useEffect(() => {
    if (!isOpen) return;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          handleNext();
          return 0;
        }
        return prev + 1;
      });
    }, 50); // 5 seconds total duration

    return () => clearInterval(timer);
  }, [isOpen, currentIndex, stories.length]);

  const handleNext = () => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setProgress(0);
    } else {
      onClose();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setProgress(0);
    }
  };

  if (!isOpen || !currentStory) return null;

  return (
    <div className="fixed inset-0 z-[300] bg-black/95 backdrop-blur-xl flex items-center justify-center">
      <Button 
        variant="ghost" 
        size="icon" 
        onClick={handlePrev} 
        disabled={currentIndex === 0}
        className="hidden md:flex absolute left-8 lg:left-24 text-white hover:bg-white/10 rounded-full h-14 w-14 z-50 transition-all"
      >
        <ChevronLeft size={40} />
      </Button>

      <div className="relative h-full w-full max-w-[450px] bg-neutral-900 md:h-[92vh] md:aspect-[9/16] md:rounded-xl overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] flex flex-col border border-white/5">
        <div className="absolute top-4 left-4 right-4 z-50 flex gap-1.5">
          {stories.map((_, i) => (
            <div key={i} className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden">
              <div 
                className={cn(
                  "h-full bg-white transition-all duration-100 ease-linear",
                  i < currentIndex ? "w-full" : i === currentIndex ? "" : "w-0"
                )}
                style={{ width: i === currentIndex ? `${progress}%` : undefined }}
              />
            </div>
          ))}
        </div>

        <div className="absolute top-8 left-4 right-4 z-50 flex items-center justify-between">
          <div className="flex items-center gap-3 bg-black/20 backdrop-blur-sm p-1 pr-4 rounded-full">
            <Avatar className="w-10 h-10 border-2 border-primary">
              <AvatarImage src={currentStory.user.avatar} />
              <AvatarFallback>{currentStory.user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col leading-tight">
              <span className="text-white text-sm font-black uppercase tracking-tight">{currentStory.user.name}</span>
              <span className="text-white/60 text-[10px] font-bold uppercase tracking-widest">ShopSync Studio</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={onClose} className="text-white hover:bg-white/10 rounded-full bg-black/20 backdrop-blur-sm">
              <X size={20} />
            </Button>
          </div>
        </div>

        <div className="flex-1 relative bg-black">
          <img 
            src={currentStory.image} 
            alt="Story content" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 flex">
            <div className="w-1/2 h-full cursor-pointer" onClick={handlePrev} />
            <div className="w-1/2 h-full cursor-pointer" onClick={handleNext} />
          </div>
        </div>

        <div className="p-4 bg-gradient-to-t from-black/90 via-black/40 to-transparent absolute bottom-0 left-0 right-0 flex gap-3 items-center pt-20">
          <div className="flex-1 relative">
            <Input 
              placeholder="Send a message..." 
              className="bg-white/10 border-white/20 text-white rounded-full h-12 px-6 text-xs placeholder:text-white/40 focus-visible:ring-primary backdrop-blur-md"
            />
          </div>
          <Button size="icon" className="h-12 w-12 rounded-full bg-primary hover:bg-primary/90 text-white shadow-lg active:scale-95 transition-all">
            <Send size={18} />
          </Button>
        </div>
      </div>

      <Button 
        variant="ghost" 
        size="icon" 
        onClick={handleNext} 
        className="hidden md:flex absolute right-8 lg:right-24 text-white hover:bg-white/10 rounded-full h-14 w-14 z-50 transition-all"
      >
        <ChevronRight size={40} />
      </Button>
    </div>
  );
}

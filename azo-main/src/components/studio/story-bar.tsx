
"use client";

import { useState } from 'react';
import { STORIES } from '@/app/lib/studio-data';
import { Plus, Camera } from 'lucide-react';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { AddStoryModal } from './add-story-modal';
import { StoryViewer } from './story-viewer';

export function StoryBar() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedStoryIndex, setSelectedStoryIndex] = useState<number | null>(null);

  return (
    <div className="bg-white rounded-xl border shadow-sm p-4 mb-6 overflow-hidden">
      <AddStoryModal open={isAddOpen} onOpenChange={setIsAddOpen} />
      
      {selectedStoryIndex !== null && (
        <StoryViewer 
          stories={STORIES} 
          initialIndex={selectedStoryIndex} 
          isOpen={selectedStoryIndex !== null} 
          onClose={() => setSelectedStoryIndex(null)} 
        />
      )}
      
      <ScrollArea className="w-full">
        <div className="flex gap-5 pb-2 px-1">
          <div 
            onClick={() => setIsAddOpen(true)}
            className="flex flex-col items-center gap-2 shrink-0 cursor-pointer group"
          >
            <div className="relative w-16 h-16 rounded-full border-2 border-dashed border-primary/40 flex items-center justify-center bg-primary/5 transition-all group-hover:bg-primary/10 group-active:scale-95">
              <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-white shadow-lg transition-transform group-hover:rotate-12">
                <Plus size={24} strokeWidth={3} />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-black text-white p-1 rounded-full border-2 border-white">
                <Camera size={10} />
              </div>
            </div>
            <span className="text-[10px] font-black uppercase tracking-tighter text-primary">Add Story</span>
          </div>

          {STORIES.map((story, index) => (
            <div 
              key={story.id} 
              onClick={() => setSelectedStoryIndex(index)}
              className="flex flex-col items-center gap-2 shrink-0 cursor-pointer group"
            >
              <div className={cn(
                "w-16 h-16 rounded-full p-0.5 border-2 transition-all group-hover:scale-105 group-active:scale-95",
                story.viewed 
                  ? "border-neutral-200" 
                  : "border-primary bg-gradient-to-tr from-primary via-primary/50 to-orange-400"
              )}>
                <div className="w-full h-full rounded-full border-2 border-white overflow-hidden bg-white">
                  <Avatar className="w-full h-full">
                    <AvatarImage src={story.user.avatar} className="object-cover" />
                    <AvatarFallback className="text-[10px] font-black uppercase bg-primary/5 text-primary">
                      {story.user.name.slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                </div>
              </div>
              <span className={cn(
                "text-[10px] font-black uppercase tracking-tighter truncate w-16 text-center transition-colors",
                story.viewed ? "text-muted-foreground" : "text-foreground group-hover:text-primary"
              )}>
                {story.user.name.split(' ')[0]}
              </span>
            </div>
          ))}
        </div>
        <ScrollBar orientation="horizontal" className="invisible" />
      </ScrollArea>
    </div>
  );
}

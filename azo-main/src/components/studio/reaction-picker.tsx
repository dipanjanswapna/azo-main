
"use client";

import { 
  Tooltip, 
  TooltipContent, 
  TooltipProvider, 
  TooltipTrigger 
} from '@/components/ui/tooltip';

const REACTIONS = [
  { label: 'Like', emoji: '👍', color: 'text-blue-500' },
  { label: 'Love', emoji: '❤️', color: 'text-primary' },
  { label: 'Care', emoji: '🥰', color: 'text-yellow-500' },
  { label: 'Haha', emoji: '😆', color: 'text-yellow-500' },
  { label: 'Wow', emoji: '😮', color: 'text-yellow-500' },
  { label: 'Sad', emoji: '😢', color: 'text-yellow-500' },
  { label: 'Angry', emoji: '😡', color: 'text-orange-500' },
];

interface ReactionPickerProps {
  onReact: (emoji: string) => void;
}

export function ReactionPicker({ onReact }: ReactionPickerProps) {
  return (
    <div className="flex items-center gap-1 p-1 bg-white rounded-full shadow-2xl border-2 border-primary/10 animate-in slide-in-from-bottom-4 zoom-in-95 duration-200">
      <TooltipProvider delayDuration={0}>
        {REACTIONS.map((reaction) => (
          <Tooltip key={reaction.label}>
            <TooltipTrigger asChild>
              <button
                onClick={() => onReact(reaction.emoji)}
                className="w-10 h-10 flex items-center justify-center text-2xl hover:scale-125 hover:-translate-y-1 transition-all duration-200 active:scale-90"
              >
                {reaction.emoji}
              </button>
            </TooltipTrigger>
            <TooltipContent className="bg-black text-white text-[10px] font-black uppercase rounded-full px-3 py-1 border-none mb-2">
              {reaction.label}
            </TooltipContent>
          </Tooltip>
        ))}
      </TooltipProvider>
    </div>
  );
}

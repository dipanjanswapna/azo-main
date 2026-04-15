
"use client";

import { useState, useRef, useEffect } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { 
  Camera, 
  Video, 
  ImageIcon, 
  X,
  Zap,
  Globe,
  Upload,
  ArrowLeft,
  Check,
  RotateCcw
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AddStoryModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function AddStoryModal({ open, onOpenChange }: AddStoryModalProps) {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [step, setStep] = useState<'selection' | 'preview'>('selection');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<'image' | 'video' | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      const isVideo = file.type.startsWith('video/');
      setMediaType(isVideo ? 'video' : 'image');
      setPreviewUrl(URL.createObjectURL(file));
      setStep('preview');
    }
  };

  const handleUpload = () => {
    toast({
      title: "Story Live!",
      description: "Your story is now visible to the community for 24 hours.",
    });
    closeAndReset();
  };

  const closeAndReset = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setMediaType(null);
    setStep('selection');
    if (onOpenChange) onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={(val) => !val && closeAndReset()}>
      <DialogContent className="sm:max-w-[450px] w-[95vw] p-0 overflow-hidden border-none rounded-2xl shadow-2xl bg-white z-[250] max-h-[92vh]">
        {step === 'selection' ? (
          <>
            <div className="bg-primary p-10 text-white text-center space-y-3">
              <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-2 shadow-inner">
                <Zap size={40} fill="currentColor" />
              </div>
              <DialogTitle className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-white">Share a Moment</DialogTitle>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Visible for 24 Hours Hub</p>
            </div>

            <div className="p-8 grid gap-4 bg-white">
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*,video/*"
                onChange={handleFileChange}
              />
              
              <Button 
                onClick={() => fileInputRef.current?.click()}
                className="h-16 rounded-2xl bg-neutral-900 hover:bg-black text-white gap-4 font-black uppercase tracking-widest text-xs justify-start px-8 transition-all active:scale-95 shadow-lg"
              >
                <div className="bg-primary p-2 rounded-xl">
                  <Camera size={20} className="text-white" />
                </div>
                Camera Source
              </Button>
              
              <Button 
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                className="h-16 rounded-2xl border-2 border-primary/20 hover:bg-primary/5 text-primary gap-4 font-black uppercase tracking-widest text-xs justify-start px-8 transition-all active:scale-95"
              >
                <div className="bg-primary/5 p-2 rounded-xl">
                  <Upload size={20} />
                </div>
                Upload Media
              </Button>

              <div className="pt-6 flex flex-col items-center gap-2 text-muted-foreground opacity-40">
                <div className="flex items-center gap-2">
                  <Globe size={14} />
                  <span className="text-[9px] font-black uppercase tracking-widest">Public Community Stream</span>
                </div>
                <p className="text-[8px] font-black uppercase tracking-tighter">By uploading, you agree to our creator terms</p>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-col h-[85vh] md:h-[90vh] bg-black relative">
            <div className="absolute top-0 left-0 right-0 p-5 z-20 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent">
              <Button variant="ghost" size="icon" onClick={() => setStep('selection')} className="text-white hover:bg-white/10 rounded-full transition-colors">
                <ArrowLeft size={24} />
              </Button>
              <div className="bg-primary px-4 py-1.5 rounded-full shadow-lg">
                <span className="text-[10px] font-black uppercase text-white tracking-widest">Review Protocol</span>
              </div>
              <div className="w-10" />
            </div>

            <div className="flex-1 flex items-center justify-center overflow-hidden p-2">
              <div className="h-full w-full max-w-[400px] aspect-[9/16] relative bg-neutral-900 rounded-xl overflow-hidden shadow-2xl border border-white/10">
                {mediaType === 'image' ? (
                  <img src={previewUrl!} alt="Preview" className="h-full w-full object-cover" />
                ) : (
                  <video src={previewUrl!} className="h-full w-full object-cover" autoPlay muted loop />
                )}
              </div>
            </div>

            <div className="p-8 bg-gradient-to-t from-black via-black/60 to-transparent absolute bottom-0 left-0 right-0 flex gap-4 pt-20">
              <Button 
                variant="outline" 
                onClick={() => setStep('selection')}
                className="flex-1 h-14 bg-white/10 border-white/20 text-white rounded-xl font-black uppercase tracking-widest text-xs hover:bg-white/20 transition-all"
              >
                <RotateCcw size={18} className="mr-2" /> Retake
              </Button>
              <Button 
                onClick={handleUpload}
                className="flex-[2] h-14 bg-primary hover:bg-primary/90 text-white rounded-xl font-black uppercase tracking-widest text-xs shadow-xl active:scale-95 transition-all"
              >
                <Check size={18} className="mr-2" /> Share Story
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

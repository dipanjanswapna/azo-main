
"use client";

import { useState, useRef, useEffect } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PRODUCTS, Product } from '@/app/lib/products';
import { 
  Video, 
  ImageIcon, 
  Search, 
  X, 
  MapPin, 
  Users,
  Upload,
  Plus,
  Trash2,
  CheckCircle2
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { uploadImage } from '@/lib/upload-client';
import { apiClient } from '@/lib/api-client';

interface CreatePostModalProps {
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function CreatePostModal({ trigger, open, onOpenChange }: CreatePostModalProps) {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [content, setContent] = useState('');
  const [mediaType, setMediaType] = useState<'image' | 'video' | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const productSuggestions = searchQuery.trim().length > 0
    ? PRODUCTS.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.id.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 10)
    : [];

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handlePost = async () => {
    setIsSubmitting(true);
    try {
      let mediaUrl = previewUrl || '';
      if (selectedFile && mediaType === 'image') {
        const uploadResult = await uploadImage(selectedFile);
        mediaUrl = uploadResult.data.url;
      }

      await apiClient('/api/studio/posts', {
        method: 'POST',
        body: JSON.stringify({
          content,
          mediaType: mediaType || 'image',
          mediaUrl: mediaUrl || null,
        }),
      });

      toast({
        title: 'Post Published',
        description: 'Your post is now live in studio feed.',
      });
      if (onOpenChange) onOpenChange(false);
      resetForm();
    } catch (error) {
      toast({
        title: 'Publish Failed',
        description: error instanceof Error ? error.message : 'Could not publish post.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setContent('');
    setSelectedProduct(null);
    setMediaType(null);
    setPreviewUrl(null);
    setSelectedFile(null);
    setSearchQuery('');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'image' | 'video') => {
    const file = e.target.files?.[0];
    if (file) {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setMediaType(type);
      setPreviewUrl(URL.createObjectURL(file));
      setSelectedFile(file);
      toast({
        title: `${type === 'image' ? 'Photo' : 'Reel'} Staged`,
        description: "Preview the content below before synchronizing.",
      });
    }
  };

  const removeMedia = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setMediaType(null);
    setSelectedFile(null);
  };

  return (
    <Dialog open={open} onOpenChange={(val) => {
      if (!val) resetForm();
      onOpenChange?.(val);
    }}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="sm:max-w-[550px] w-[95vw] p-0 overflow-hidden border-none rounded-2xl shadow-2xl bg-white z-[250] flex flex-col max-h-[90vh]">
        {/* Fixed Header */}
        <DialogHeader className="p-6 border-b bg-white shrink-0">
          <DialogTitle className="text-center font-black uppercase tracking-tighter text-primary text-xl md:text-2xl">
            Create Community Post
          </DialogTitle>
        </DialogHeader>

        {/* Scrollable Content Area */}
        <ScrollArea className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-8">
            {/* User Profile Info */}
            <div className="flex items-center gap-4">
              <Avatar className="w-12 h-12 border shadow-sm">
                <AvatarImage src="https://picsum.photos/seed/me/100/100" />
                <AvatarFallback>ME</AvatarFallback>
              </Avatar>
              <div className="space-y-1">
                <p className="text-sm font-black uppercase tracking-tight">John Doe</p>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 bg-neutral-100 px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest text-muted-foreground border">
                    <Users size={12} /> Public
                  </div>
                  <div className="flex items-center gap-1 bg-neutral-100 px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest text-muted-foreground border">
                    <MapPin size={12} /> Tech Hub
                  </div>
                </div>
              </div>
            </div>

            {/* Content Input Area */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-500"></div>
              <Textarea 
                placeholder="What's happening in your setup today? Mention hardware, SKUs, or performance notes..." 
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="relative min-h-[160px] bg-white border-2 border-primary/20 rounded-2xl p-6 text-base focus-visible:ring-primary shadow-sm resize-none font-medium placeholder:text-muted-foreground/50 transition-all focus:border-primary"
              />
            </div>

            {/* Visual Protocol Section */}
            <div className="space-y-4">
              <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-primary/60 ml-1">Visual Protocol</Label>
              
              {previewUrl ? (
                <div className="relative group rounded-2xl overflow-hidden border-4 border-neutral-100 aspect-video bg-black shadow-lg">
                  {mediaType === 'image' ? (
                    <img src={previewUrl} className="w-full h-full object-cover" alt="Preview" />
                  ) : (
                    <video src={previewUrl} className="w-full h-full object-contain" autoPlay muted loop />
                  )}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button variant="destructive" size="sm" onClick={removeMedia} className="rounded-xl font-black uppercase tracking-widest text-[10px] h-10 px-6">
                      <Trash2 size={16} className="mr-2" /> Remove Media
                    </Button>
                  </div>
                  <div className="absolute top-4 left-4 bg-primary text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest flex items-center gap-1.5 shadow-lg">
                    <CheckCircle2 size={12} /> {mediaType === 'image' ? 'Photo' : 'Reel'} Staged
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="file" ref={imageInputRef} className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 'image')} />
                  <input type="file" ref={videoInputRef} className="hidden" accept="video/*" onChange={(e) => handleFileChange(e, 'video')} />
                  
                  <Button 
                    variant="outline" 
                    onClick={() => imageInputRef.current?.click()}
                    className="rounded-2xl h-32 flex-col gap-3 border-2 border-dashed border-primary/20 hover:border-primary hover:bg-primary/5 text-primary transition-all font-black uppercase text-[11px] tracking-[0.2em] bg-neutral-50/50"
                  >
                    <div className="bg-white p-3 rounded-xl shadow-sm border border-primary/10">
                      <ImageIcon size={28} />
                    </div>
                    Add Photo
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => videoInputRef.current?.click()}
                    className="rounded-2xl h-32 flex-col gap-3 border-2 border-dashed border-primary/20 hover:border-primary hover:bg-primary/5 text-primary transition-all font-black uppercase text-[11px] tracking-[0.2em] bg-neutral-50/50"
                  >
                    <div className="bg-white p-3 rounded-xl shadow-sm border border-primary/10">
                      <Video size={28} />
                    </div>
                    Add Reel
                  </Button>
                </div>
              )}
            </div>

            {/* Hardware / SKU Tagging Area */}
            <div className="space-y-4 pb-4">
              <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-primary/60 ml-1">Mention Hardware / SKU</Label>
              {selectedProduct ? (
                <div className="flex items-center justify-between p-4 bg-primary/5 border-2 border-primary/20 rounded-2xl animate-in zoom-in-95 duration-200">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl overflow-hidden border-2 border-white bg-white shadow-sm">
                      <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-[11px] font-black uppercase tracking-tight truncate max-w-[240px] leading-none">{selectedProduct.name}</p>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase">{selectedProduct.brand}</p>
                      <p className="text-xs font-black text-primary mt-1">${selectedProduct.price}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => setSelectedProduct(null)} className="h-10 w-10 rounded-full hover:bg-primary/10 text-primary">
                    <X size={20} />
                  </Button>
                </div>
              ) : (
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/60" size={20} />
                  <Input 
                    placeholder="Search SKU or Name to link hardware..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 h-14 rounded-2xl bg-neutral-50 border-2 border-transparent focus-visible:ring-primary focus-visible:border-primary font-black uppercase text-[11px] tracking-widest placeholder:opacity-40 transition-all"
                  />
                  
                  {productSuggestions.length > 0 && (
                    <div className="absolute bottom-full mb-3 left-0 right-0 bg-white border-2 border-primary/10 shadow-2xl rounded-2xl z-[300] overflow-hidden animate-in slide-in-from-bottom-2 duration-300">
                      <ScrollArea className="max-h-[250px]">
                        <div className="p-2 space-y-1">
                          {productSuggestions.map(p => (
                            <div 
                              key={p.id} 
                              onClick={() => { setSelectedProduct(p); setSearchQuery(''); }}
                              className="flex items-center gap-4 p-3 hover:bg-primary/5 cursor-pointer rounded-xl transition-all group"
                            >
                              <div className="w-12 h-12 rounded-lg bg-neutral-100 overflow-hidden shrink-0 border group-hover:border-primary transition-colors">
                                <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <span className="text-[10px] font-black uppercase truncate block leading-none mb-1 group-hover:text-primary transition-colors">{p.name}</span>
                                <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">{p.brand} • ${p.price}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </ScrollArea>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </ScrollArea>

        {/* Fixed Footer */}
        <div className="p-6 border-t bg-white shrink-0 shadow-[0_-8px_30px_rgb(0,0,0,0.04)]">
          <Button 
            onClick={handlePost} 
            disabled={isSubmitting || (!content.trim() && !previewUrl)}
            className="w-full h-16 bg-primary hover:bg-primary/90 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-[11px] shadow-lg shadow-primary/20 transition-all active:scale-95 disabled:opacity-30"
          >
            {isSubmitting ? 'Publishing...' : 'Post Content Protocol'}
          </Button>
          <p className="text-center text-[9px] font-black uppercase tracking-[0.3em] text-muted-foreground/40 mt-4">
            ShopSync Community Standard v2.0
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

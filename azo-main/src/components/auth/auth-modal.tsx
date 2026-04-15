
"use client";

import { useState } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { LogIn, UserPlus, Mail, Lock, User, Chrome, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface AuthModalProps {
  trigger?: React.ReactNode;
  defaultTab?: 'login' | 'register';
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function AuthModal({ trigger, defaultTab = 'login', open, onOpenChange }: AuthModalProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>(defaultTab);
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Welcome back!",
      description: "You have successfully logged into your ShopSync account.",
    });
    if (onOpenChange) onOpenChange(false);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Account Created!",
      description: "Welcome to ShopSync. Start exploring premium tech now.",
    });
    if (onOpenChange) onOpenChange(false);
  };

  const handleSocialLogin = (provider: string) => {
    toast({
      title: `Connecting to ${provider}...`,
      description: "Please wait while we authenticate your session.",
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent 
        className="sm:max-w-[420px] w-[95vw] p-0 overflow-hidden border-none rounded-2xl shadow-2xl bg-white z-[200] max-h-[90vh] flex flex-col"
      >
        <div className="bg-primary p-6 md:p-8 text-white text-center space-y-1 shrink-0">
          <h2 className="text-2xl md:text-3xl font-black font-headline tracking-tighter uppercase">ShopSync</h2>
          <p className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Premium Tech Ecosystem</p>
        </div>

        <Tabs defaultValue={activeTab} onValueChange={(v) => setActiveTab(v as any)} className="w-full flex-1 flex flex-col overflow-hidden">
          <TabsList className="grid w-full grid-cols-2 rounded-none bg-neutral-100 h-12 md:h-14 p-0 border-b shrink-0">
            <TabsTrigger 
              value="login" 
              className="rounded-none data-[state=active]:bg-white data-[state=active]:text-primary font-black uppercase text-[9px] md:text-[10px] tracking-widest border-r"
            >
              <LogIn size={14} className="mr-2" /> Login
            </TabsTrigger>
            <TabsTrigger 
              value="register" 
              className="rounded-none data-[state=active]:bg-white data-[state=active]:text-primary font-black uppercase text-[9px] md:text-[10px] tracking-widest"
            >
              <UserPlus size={14} className="mr-2" /> Register
            </TabsTrigger>
          </TabsList>

          <ScrollArea className="flex-1 overflow-y-auto bg-white">
            <div className="p-6 md:p-8 space-y-6">
              <TabsContent value="login" className="m-0 space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest opacity-60">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                      <Input placeholder="name@example.com" className="pl-10 h-12 rounded-xl border-primary/10 focus:ring-primary bg-neutral-50" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <Label className="text-[10px] font-black uppercase tracking-widest opacity-60">Password</Label>
                      <button type="button" className="text-[9px] font-black uppercase text-primary hover:underline">Forgot?</button>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                      <Input type="password" placeholder="••••••••" className="pl-10 h-12 rounded-xl border-primary/10 focus:ring-primary bg-neutral-50" required />
                    </div>
                  </div>
                  <Button type="submit" className="w-full h-14 bg-primary hover:bg-primary/90 rounded-xl font-black uppercase tracking-widest text-xs shadow-lg transition-all active:scale-95">
                    Sign In Now
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="register" className="m-0 space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest opacity-60">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                      <Input placeholder="John Doe" className="pl-10 h-12 rounded-xl border-primary/10 focus:ring-primary bg-neutral-50" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest opacity-60">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                      <Input type="email" placeholder="name@example.com" className="pl-10 h-12 rounded-xl border-primary/10 focus:ring-primary bg-neutral-50" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest opacity-60">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                      <Input type="password" placeholder="Min 8 characters" className="pl-10 h-12 rounded-xl border-primary/10 focus:ring-primary bg-neutral-50" required />
                    </div>
                  </div>
                  <Button type="submit" className="w-full h-14 bg-primary hover:bg-primary/90 rounded-xl font-black uppercase tracking-widest text-xs shadow-lg transition-all active:scale-95">
                    Create Account
                  </Button>
                </form>
              </TabsContent>

              <div className="relative pt-2">
                <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-muted"></span></div>
                <div className="relative flex justify-center text-[9px] font-black uppercase tracking-widest"><span className="bg-white px-2 text-muted-foreground">Or Continue With</span></div>
              </div>

              <div className="grid grid-cols-1 gap-3">
                <Button variant="outline" onClick={() => handleSocialLogin('Google')} className="h-12 rounded-xl border-primary/10 hover:bg-primary/5 font-bold text-xs gap-3">
                  <Chrome size={18} className="text-primary" /> Google Login
                </Button>
              </div>
              
              <p className="text-[9px] text-center text-muted-foreground font-black uppercase tracking-widest pb-4">
                By continuing, you agree to ShopSync's <br />
                <button className="text-primary hover:underline">Terms of Service</button> & <button className="text-primary hover:underline">Privacy Policy</button>
              </p>
            </div>
          </ScrollArea>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}

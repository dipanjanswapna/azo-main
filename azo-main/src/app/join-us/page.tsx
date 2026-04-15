
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Store, 
  Users, 
  ChevronRight, 
  Briefcase, 
  TrendingUp, 
  CheckCircle2, 
  Zap, 
  MapPin, 
  Smartphone,
  Globe,
  DollarSign,
  Award
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const BRANCHES = [
  { id: 'br-1', name: 'ShopSync Central - Dhaka' },
  { id: 'br-2', name: 'ShopSync Hub - Chittagong' },
  { id: 'br-3', name: 'ShopSync Express - Sylhet' },
];

export default function JoinUsPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent, type: 'Sales' | 'Affiliate') => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      toast({
        title: `${type} Application Staged!`,
        description: "Our synchronization team will review your profile within 48 hours.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="balanced-container py-8 md:py-16">
      {/* Hero Section */}
      <div className="text-center space-y-4 mb-12 md:mb-20">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] animate-in fade-in zoom-in duration-500">
          <Zap size={14} fill="currentColor" /> Global Expansion Protocol
        </div>
        <h1 className="text-4xl md:text-6xl font-black font-headline text-primary uppercase tracking-tighter leading-none">
          Power the Ecosystem
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto font-bold text-sm md:text-lg">
          Join the ShopSync network as a physical outlet specialist or a digital affiliate partner.
        </p>
      </div>

      <Tabs defaultValue="outlet" className="w-full max-w-5xl mx-auto">
        <TabsList className="grid w-full grid-cols-2 h-16 md:h-20 bg-neutral-100 p-1.5 rounded-xl mb-8 md:mb-12">
          <TabsTrigger 
            value="outlet" 
            className="rounded-xl data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-lg font-black uppercase text-[10px] md:text-xs tracking-widest gap-2"
          >
            <Store size={18} /> Outlet Sales
          </TabsTrigger>
          <TabsTrigger 
            value="affiliate" 
            className="rounded-xl data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-lg font-black uppercase text-[10px] md:text-xs tracking-widest gap-2"
          >
            <Users size={18} /> Affiliate Partner
          </TabsTrigger>
        </TabsList>

        {/* Outlet Sales Path */}
        <TabsContent value="outlet" className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6">
              <div className="space-y-4">
                <h3 className="text-xl font-black uppercase tracking-tight text-primary">Retail Excellence</h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-medium">
                  We are looking for tech-savvy individuals to manage our physical showrooms and provide expert hardware consultations.
                </p>
              </div>
              
              <div className="space-y-3">
                {[
                  { icon: Award, text: "Competitive Base + Commission" },
                  { icon: Briefcase, text: "Advanced Product Training" },
                  { icon: MapPin, text: "Strategic Branch Placement" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-white border border-primary/5 rounded-xl shadow-sm">
                    <div className="bg-primary/10 p-2 rounded-lg text-primary">
                      <item.icon size={16} />
                    </div>
                    <span className="text-[11px] font-black uppercase tracking-tight">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <Card className="lg:col-span-2 border-none shadow-2xl rounded-xl overflow-hidden bg-white">
              <CardHeader className="bg-primary/5 p-6 border-b border-primary/10">
                <CardTitle className="text-xl font-black uppercase tracking-tighter text-primary">Sales Protocol Application</CardTitle>
                <CardDescription className="font-bold text-[10px] uppercase tracking-widest text-primary/60">Personnel Data Submission</CardDescription>
              </CardHeader>
              <CardContent className="p-6 md:p-10">
                <form onSubmit={(e) => handleSubmit(e, 'Sales')} className="grid gap-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest opacity-60">Full Name</Label>
                      <Input placeholder="John Doe" required className="h-12 rounded-xl border-primary/10 focus:ring-primary" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest opacity-60">Contact Number</Label>
                      <Input placeholder="+880 1XXX-XXXXXX" required className="h-12 rounded-xl border-primary/10 focus:ring-primary" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest opacity-60">Email Protocol</Label>
                      <Input type="email" placeholder="name@example.com" required className="h-12 rounded-xl border-primary/10 focus:ring-primary" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest opacity-60">Preferred Branch</Label>
                      <Select required>
                        <SelectTrigger className="h-12 rounded-xl border-primary/10 focus:ring-primary font-bold">
                          <SelectValue placeholder="Select Location" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl border-primary/10">
                          {BRANCHES.map(branch => (
                            <SelectItem key={branch.id} value={branch.id} className="font-bold uppercase text-[10px] tracking-tight">{branch.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest opacity-60">Relevant Experience</Label>
                    <Textarea placeholder="Briefly describe your background in tech sales..." className="min-h-[120px] rounded-xl border-primary/10 focus:ring-primary p-4" />
                  </div>

                  <Button type="submit" disabled={loading} className="w-full h-14 bg-primary hover:bg-primary/90 rounded-xl font-black uppercase tracking-[0.2em] text-xs shadow-xl transition-all active:scale-95">
                    {loading ? "Synchronizing Data..." : "Apply for Outlet Role"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Affiliate Path */}
        <TabsContent value="affiliate" className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6">
              <div className="space-y-4">
                <h3 className="text-xl font-black uppercase tracking-tight text-primary">Sync & Earn Program</h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-medium">
                  Monetize your tech content and influence. Share our premium hardware with your community and earn industry-leading commissions.
                </p>
              </div>
              
              <div className="space-y-3">
                {[
                  { icon: DollarSign, text: "High Commission Rates" },
                  { icon: TrendingUp, text: "Real-time Tracking Dashboard" },
                  { icon: Globe, text: "Unlimited Audience Reach" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-white border border-primary/5 rounded-xl shadow-sm">
                    <div className="bg-primary/10 p-2 rounded-lg text-primary">
                      <item.icon size={16} />
                    </div>
                    <span className="text-[11px] font-black uppercase tracking-tight">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <Card className="lg:col-span-2 border-none shadow-2xl rounded-xl overflow-hidden bg-white">
              <CardHeader className="bg-primary/5 p-6 border-b border-primary/10">
                <CardTitle className="text-xl font-black uppercase tracking-tighter text-primary">Affiliate Onboarding</CardTitle>
                <CardDescription className="font-bold text-[10px] uppercase tracking-widest text-primary/60">Digital Partner Registration</CardDescription>
              </CardHeader>
              <CardContent className="p-6 md:p-10">
                <form onSubmit={(e) => handleSubmit(e, 'Affiliate')} className="grid gap-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest opacity-60">Full Name</Label>
                      <Input placeholder="Digital Creator" required className="h-12 rounded-xl border-primary/10 focus:ring-primary" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest opacity-60">Primary Email</Label>
                      <Input type="email" placeholder="creator@platform.com" required className="h-12 rounded-xl border-primary/10 focus:ring-primary" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest opacity-60">Primary Social Platform</Label>
                      <Select required>
                        <SelectTrigger className="h-12 rounded-xl border-primary/10 focus:ring-primary font-bold">
                          <SelectValue placeholder="Select Platform" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl border-primary/10">
                          <SelectItem value="facebook" className="font-bold uppercase text-[10px]">Facebook</SelectItem>
                          <SelectItem value="instagram" className="font-bold uppercase text-[10px]">Instagram</SelectItem>
                          <SelectItem value="youtube" className="font-bold uppercase text-[10px]">YouTube</SelectItem>
                          <SelectItem value="tiktok" className="font-bold uppercase text-[10px]">TikTok</SelectItem>
                          <SelectItem value="blog" className="font-bold uppercase text-[10px]">Personal Blog</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest opacity-60">Handle / Website URL</Label>
                      <div className="relative">
                        <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-primary/40" size={16} />
                        <Input placeholder="@username or url" required className="pl-10 h-12 rounded-xl border-primary/10 focus:ring-primary" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest opacity-60">Niche / Audience Description</Label>
                    <Textarea placeholder="Tell us about your audience and the type of tech you review..." className="min-h-[120px] rounded-xl border-primary/10 focus:ring-primary p-4" />
                  </div>

                  <Button type="submit" disabled={loading} className="w-full h-14 bg-primary hover:bg-primary/90 rounded-xl font-black uppercase tracking-[0.2em] text-xs shadow-xl transition-all active:scale-95">
                    {loading ? "Validating Channel..." : "Register as Affiliate Partner"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Trust Badges */}
      <div className="mt-20 border-t pt-12 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
        <div className="flex flex-col items-center gap-2">
          <CheckCircle2 size={32} className="text-primary" />
          <span className="text-[9px] font-black uppercase tracking-widest">Verified Program</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Smartphone size={32} className="text-primary" />
          <span className="text-[9px] font-black uppercase tracking-widest">Mobile Friendly</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Briefcase size={32} className="text-primary" />
          <span className="text-[9px] font-black uppercase tracking-widest">Career Growth</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Award size={32} className="text-primary" />
          <span className="text-[9px] font-black uppercase tracking-widest">Industry Standard</span>
        </div>
      </div>
    </div>
  );
}

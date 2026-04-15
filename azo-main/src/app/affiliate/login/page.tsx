
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  TrendingUp, 
  ArrowLeft,
  Key,
  Globe,
  Mail,
  FlaskConical
} from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { loginWithRole } from '@/lib/role-auth';

export default function AffiliateLoginPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleLogin = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setLoading(true);
    try {
      const result = await loginWithRole({
        email: formData.email,
        password: formData.password,
        role: 'AFFILIATE',
      });
      toast({
        title: "Creator Dashboard Live",
        description: "Firebase session and AFFILIATE role verified.",
      });
      router.push(result.redirectTo);
    } catch (error) {
      toast({
        title: "Login Failed",
        description: error instanceof Error ? error.message : 'Could not authenticate',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = () => {
    setFormData({ email: 'affiliate@example.com', password: 'password123' });
    toast({
      title: "Syncing Test Profile",
      description: "Demo credentials filled. Use real Firebase account in production.",
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 p-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-emerald-600/20" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-emerald-600/5 rounded-full blur-3xl" />
      
      <div className="w-full max-w-[450px] space-y-6 relative z-10">
        <div className="flex justify-center mb-8">
          <Link href="/" className="flex flex-col items-center gap-1 group">
            <span className="font-headline font-black text-3xl text-primary tracking-tighter uppercase">ShopSync</span>
            <div className="h-0.5 w-12 bg-primary rounded-full transition-all group-hover:w-24" />
          </Link>
        </div>

        <Card className="border-none shadow-2xl rounded-2xl overflow-hidden bg-white">
          <CardHeader className="bg-emerald-600 p-8 text-white text-center space-y-2">
            <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-inner backdrop-blur-md">
              <TrendingUp size={32} />
            </div>
            <CardTitle className="text-2xl font-black uppercase tracking-tighter">Affiliate Partner</CardTitle>
            <CardDescription className="text-white/70 font-black text-[10px] uppercase tracking-[0.2em]">Sync & Earn Portal</CardDescription>
          </CardHeader>
          
          <CardContent className="p-8">
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Creator Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-600/40" size={18} />
                    <Input 
                      type="email"
                      placeholder="creator@sync.com" 
                      required 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="pl-12 h-12 rounded-xl border-emerald-600/10 bg-neutral-50 focus:ring-emerald-600 font-bold" 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center px-1">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Secure Key</Label>
                    <button type="button" className="text-[9px] font-black uppercase text-emerald-600 hover:underline">Forgot Key?</button>
                  </div>
                  <div className="relative">
                    <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-600/40" size={18} />
                    <Input 
                      type="password" 
                      placeholder="••••••••" 
                      required 
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      className="pl-12 h-12 rounded-xl border-emerald-600/10 bg-neutral-50 focus:ring-emerald-600 font-bold" 
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-3">
                <Button 
                  type="submit" 
                  disabled={loading}
                  className="w-full h-14 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-emerald-600/20 transition-all active:scale-95"
                >
                  {loading ? "Opening Dashboard..." : "Access Earnings Hub"}
                </Button>

                <Button 
                  type="button"
                  variant="outline"
                  onClick={handleDemoLogin}
                  disabled={loading}
                  className="w-full h-12 border-dashed border-2 border-emerald-600/20 hover:bg-emerald-600/5 text-emerald-600 rounded-xl font-black uppercase tracking-widest text-[9px] gap-2"
                >
                  <FlaskConical size={14} /> Quick Sync (Demo Access)
                </Button>
              </div>
            </form>

            <div className="mt-8 pt-6 border-t border-dashed flex flex-col items-center gap-4 text-center">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-tight">
                Want to monetize your content?
              </p>
              <Button asChild variant="outline" className="rounded-xl h-10 px-6 border-emerald-600 text-emerald-600 font-black uppercase text-[9px] tracking-widest hover:bg-emerald-600/5 transition-all">
                <Link href="/join-us">Become a Partner</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="flex items-center justify-between px-2">
          <Link href="/" className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft size={14} /> Back to Shop
          </Link>
          <div className="flex items-center gap-1 opacity-40">
            <Globe size={12} />
            <span className="text-[8px] font-black uppercase">Creator Ecosystem v2.0</span>
          </div>
        </div>
      </div>
    </div>
  );
}

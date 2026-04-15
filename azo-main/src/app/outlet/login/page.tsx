
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Lock, 
  User, 
  Store, 
  ShieldCheck, 
  ChevronRight, 
  ArrowLeft,
  Key,
  Smartphone,
  FlaskConical
} from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { loginWithRole } from '@/lib/role-auth';

const BRANCHES = [
  { id: 'br-1', name: 'ShopSync Central - Dhaka' },
  { id: 'br-2', name: 'ShopSync Hub - Chittagong' },
  { id: 'br-3', name: 'ShopSync Express - Sylhet' },
];

export default function OutletLoginPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ branch: '', email: '', password: '' });

  const handleLogin = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setLoading(true);
    try {
      const result = await loginWithRole({
        email: formData.email,
        password: formData.password,
        role: 'OUTLET',
      });
      toast({
        title: "Personnel Access Granted",
        description: "Firebase session and OUTLET role verified.",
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
    setFormData({ branch: 'br-1', email: 'outlet@example.com', password: 'password123' });
    toast({
      title: "Test Protocol Initiated",
      description: "Demo credentials filled. Use real Firebase account in production.",
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 p-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-primary/20" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="w-full max-w-[450px] space-y-6 relative z-10">
        <div className="flex justify-center mb-8">
          <Link href="/" className="flex flex-col items-center gap-1 group">
            <span className="font-headline font-black text-3xl text-primary tracking-tighter uppercase">ShopSync</span>
            <div className="h-0.5 w-12 bg-primary rounded-full transition-all group-hover:w-24" />
          </Link>
        </div>

        <Card className="border-none shadow-2xl rounded-2xl overflow-hidden bg-white">
          <CardHeader className="bg-primary p-8 text-white text-center space-y-2">
            <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-inner backdrop-blur-md">
              <ShieldCheck size={32} />
            </div>
            <CardTitle className="text-2xl font-black uppercase tracking-tighter">Outlet Personnel</CardTitle>
            <CardDescription className="text-white/70 font-black text-[10px] uppercase tracking-[0.2em]">Management Access Protocol</CardDescription>
          </CardHeader>
          
          <CardContent className="p-8">
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Assigned Branch</Label>
                  <Select value={formData.branch} onValueChange={(v) => setFormData({...formData, branch: v})} required>
                    <SelectTrigger className="h-12 rounded-xl border-primary/10 bg-neutral-50 focus:ring-primary font-bold">
                      <div className="flex items-center gap-2">
                        <Store size={16} className="text-primary" />
                        <SelectValue placeholder="Select Your Outlet" />
                      </div>
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-primary/10">
                      {BRANCHES.map(branch => (
                        <SelectItem key={branch.id} value={branch.id} className="font-bold uppercase text-[10px]">
                          {branch.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Personnel Email / ID</Label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/40" size={18} />
                    <Input 
                      type="email"
                      placeholder="outlet@example.com" 
                      required 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="pl-12 h-12 rounded-xl border-primary/10 bg-neutral-50 focus:ring-primary font-bold" 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center px-1">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Access Key</Label>
                    <button type="button" className="text-[9px] font-black uppercase text-primary hover:underline">Reset Token</button>
                  </div>
                  <div className="relative">
                    <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/40" size={18} />
                    <Input 
                      type="password" 
                      placeholder="••••••••" 
                      required 
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      className="pl-12 h-12 rounded-xl border-primary/10 bg-neutral-50 focus:ring-primary font-bold" 
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-3">
                <Button 
                  type="submit" 
                  disabled={loading}
                  className="w-full h-14 bg-primary hover:bg-primary/90 text-white rounded-xl font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-primary/20 transition-all active:scale-95"
                >
                  {loading ? "Authenticating..." : "Initiate Session"}
                </Button>
                
                <Button 
                  type="button"
                  variant="outline"
                  onClick={handleDemoLogin}
                  disabled={loading}
                  className="w-full h-12 border-dashed border-2 border-primary/20 hover:bg-primary/5 text-primary rounded-xl font-black uppercase tracking-widest text-[9px] gap-2"
                >
                  <FlaskConical size={14} /> Quick Sync (Demo Access)
                </Button>
              </div>
            </form>

            <div className="mt-8 pt-6 border-t border-dashed flex flex-col items-center gap-4 text-center">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-tight">
                Not a personnel member yet?
              </p>
              <Button asChild variant="outline" className="rounded-xl h-10 px-6 border-primary text-primary font-black uppercase text-[9px] tracking-widest hover:bg-primary/5 transition-all">
                <Link href="/join-us">Apply for Outlet Role</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="flex items-center justify-between px-2">
          <Link href="/" className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft size={14} /> Back to Hub
          </Link>
          <div className="flex items-center gap-4 opacity-40">
            <div className="flex items-center gap-1">
              <Smartphone size={12} />
              <span className="text-[8px] font-black uppercase">v2.0 Mobile Sync</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

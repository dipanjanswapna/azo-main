
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  ShieldAlert, 
  Lock, 
  Cpu, 
  Fingerprint, 
  ArrowLeft,
  Key,
  Terminal,
  Activity,
  FlaskConical
} from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { loginWithRole } from '@/lib/role-auth';

export default function AdminLoginPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '', totp: '' });

  const handleAdminLogin = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setLoading(true);

    try {
      const result = await loginWithRole({
        email: formData.email,
        password: formData.password,
        role: 'ADMIN',
      });
      toast({
        title: "Superuser Access Granted",
        description: "Firebase session and ADMIN role have been verified.",
      });
      router.push(result.redirectTo);
    } catch (error) {
      toast({
        title: "Access Denied",
        description: error instanceof Error ? error.message : 'Login failed',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = () => {
    setFormData({ email: 'admin@example.com', password: 'password123', totp: '123456' });
    toast({
      title: "Admin Override Initiated",
      description: "Demo credentials filled. Use real Firebase account in production.",
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 p-4 relative overflow-hidden">
      {/* Visual Cues */}
      <div className="absolute top-0 left-0 w-full h-1 bg-pink-600/30" />
      <div className="absolute -top-48 -right-48 w-96 h-96 bg-pink-600/10 rounded-full blur-[120px]" />
      <div className="absolute -bottom-48 -left-48 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />
      
      <div className="w-full max-w-[480px] space-y-8 relative z-10">
        <div className="flex justify-center">
          <Link href="/" className="flex flex-col items-center gap-2 group">
            <span className="font-headline font-black text-3xl text-neutral-900 tracking-tighter uppercase">ShopSync <span className="text-pink-600">Core</span></span>
            <div className="h-0.5 w-16 bg-pink-600 rounded-full transition-all group-hover:w-32" />
          </Link>
        </div>

        <Card className="border-none shadow-2xl rounded-xl overflow-hidden bg-white border border-neutral-200">
          <CardHeader className="bg-pink-600 p-10 text-white text-center space-y-3 relative">
            <div className="bg-white/10 w-20 h-20 rounded-xl flex items-center justify-center mx-auto mb-2 shadow-2xl backdrop-blur-md border border-white/20 animate-pulse">
              <ShieldAlert size={40} />
            </div>
            <div className="space-y-1">
              <CardTitle className="text-3xl font-black uppercase tracking-tighter">Admin Portal</CardTitle>
              <CardDescription className="text-pink-100/70 font-black text-[10px] uppercase tracking-[0.2em]">Administrator Command Center</CardDescription>
            </div>
            <div className="absolute top-4 right-4 flex items-center gap-2 opacity-40">
              <Activity size={12} className="text-white" />
              <span className="text-[8px] font-black uppercase">Live Node</span>
            </div>
          </CardHeader>
          
          <CardContent className="p-10">
            <form onSubmit={handleAdminLogin} className="space-y-6">
              <div className="space-y-5">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-1">Superuser Identity</Label>
                  <div className="relative">
                    <Fingerprint className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-600/40" size={18} />
                    <input 
                      type="email"
                      placeholder="admin@example.com" 
                      required 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full pl-12 h-14 rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-900 focus:ring-2 focus:ring-pink-600 focus:border-pink-600 font-bold placeholder:text-neutral-300 outline-none transition-all" 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center px-1">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-neutral-400">Master Key</Label>
                    <button type="button" className="text-[9px] font-black uppercase text-pink-600 hover:text-pink-700 underline underline-offset-4">Vault Reset</button>
                  </div>
                  <div className="relative">
                    <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-600/40" size={18} />
                    <input 
                      type="password" 
                      placeholder="••••••••••••" 
                      required 
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      className="w-full pl-12 h-14 rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-900 focus:ring-2 focus:ring-pink-600 focus:border-pink-600 font-bold placeholder:text-neutral-300 outline-none transition-all" 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-1">Security Token (TOTP)</Label>
                  <div className="relative">
                    <Terminal className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-600/40" size={18} />
                    <input 
                      placeholder="Enter 6-digit Code" 
                      maxLength={6}
                      value={formData.totp}
                      onChange={(e) => setFormData({...formData, totp: e.target.value})}
                      className="w-full pl-12 h-14 rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-900 focus:ring-2 focus:ring-pink-600 focus:border-pink-600 font-bold placeholder:text-neutral-300 outline-none transition-all" 
                    />
                  </div>
                </div>
              </div>

              <div className="p-4 bg-pink-50 border border-pink-100 rounded-xl flex items-center gap-4 mb-2">
                <div className="bg-pink-600/10 p-2 rounded-xl text-pink-600">
                  <Cpu size={20} />
                </div>
                <div className="space-y-0.5">
                  <p className="text-[9px] font-black text-pink-600 uppercase tracking-widest">Auth Protocol</p>
                  <p className="text-[10px] font-bold text-neutral-500 uppercase leading-none">Encrypted AES-256 Stream Active</p>
                </div>
              </div>

              <div className="grid gap-3">
                <Button 
                  type="submit" 
                  disabled={loading}
                  className="w-full h-16 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-pink-600/30 transition-all active:scale-95 flex items-center justify-center gap-3"
                >
                  {loading ? (
                    <>
                      <Activity className="animate-spin" size={18} />
                      Verifying Access...
                    </>
                  ) : (
                    <>
                      <Lock size={18} />
                      Authorize Session
                    </>
                  )}
                </Button>

                <Button 
                  type="button"
                  variant="outline"
                  onClick={handleDemoLogin}
                  disabled={loading}
                  className="w-full h-12 border-dashed border-2 border-pink-200 hover:bg-pink-50 text-pink-600 rounded-xl font-black uppercase tracking-widest text-[9px] gap-2"
                >
                  <FlaskConical size={14} /> Quick Sync (Demo Access)
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="flex items-center justify-between px-2">
          <Link href="/" className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-neutral-400 hover:text-pink-600 transition-colors">
            <ArrowLeft size={14} /> Exit to Public Store
          </Link>
          <div className="flex items-center gap-4 opacity-30">
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[8px] font-black uppercase text-neutral-900">Security Patch v4.2</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

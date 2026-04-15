
import Link from 'next/link';
import { ShieldCheck, User, Users, Store, Target, TrendingUp, ShieldAlert } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white border-t mt-auto py-12 md:py-20">
      <div className="balanced-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-6">
            <h3 className="font-headline font-black text-2xl text-primary tracking-tighter uppercase">ShopSync</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-medium">
              The premium tech marketplace for everyone, everywhere. Building the future of accessible hardware.
            </p>
            <div className="flex gap-4">
              {['FB', 'IG', 'YT', 'TW'].map(s => (
                <div key={s} className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-[10px] font-black hover:bg-primary hover:text-white transition-all cursor-pointer shadow-sm">
                  {s}
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-6">Partnership Hub</h4>
            <ul className="text-[11px] font-bold uppercase tracking-tight text-muted-foreground space-y-4">
              <li><Link href="/join-us" className="hover:text-primary transition-colors flex items-center gap-2"><div className="w-1 h-1 bg-primary/40 rounded-full" /> Become an Affiliate</Link></li>
              <li><Link href="/join-us" className="hover:text-primary transition-colors flex items-center gap-2"><div className="w-1 h-1 bg-primary/40 rounded-full" /> Outlet Sales Hiring</Link></li>
              <li><Link href="/shop" className="hover:text-primary transition-colors flex items-center gap-2"><div className="w-1 h-1 bg-primary/40 rounded-full" /> Vendor Solutions</Link></li>
              <li><Link href="/studio" className="hover:text-primary transition-colors flex items-center gap-2"><div className="w-1 h-1 bg-primary/40 rounded-full" /> Creator Network</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-6">Personnel Access</h4>
            <ul className="text-[11px] font-bold uppercase tracking-tight text-muted-foreground space-y-4">
              <li>
                <Link href="/outlet/login" className="hover:text-primary transition-colors flex items-center gap-2 group">
                  <Store size={14} className="text-primary/40 group-hover:text-primary" /> Outlet Login
                </Link>
              </li>
              <li>
                <Link href="/salesman/login" className="hover:text-primary transition-colors flex items-center gap-2 group">
                  <Target size={14} className="text-blue-600/40 group-hover:text-blue-600" /> Sales Hub
                </Link>
              </li>
              <li>
                <Link href="/affiliate/login" className="hover:text-primary transition-colors flex items-center gap-2 group">
                  <TrendingUp size={14} className="text-emerald-600/40 group-hover:text-emerald-600" /> Affiliate Portal
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="hover:text-primary transition-colors flex items-center gap-2 group">
                  <ShieldAlert size={14} className="text-indigo-600/40 group-hover:text-indigo-600" /> Admin Core
                </Link>
              </li>
              <li>
                <Link href="/join-us" className="hover:text-primary transition-colors flex items-center gap-2 group">
                  <ShieldCheck size={14} className="text-primary/40 group-hover:text-primary" /> Management Hub
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-6">Sync Updates</h4>
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-4">Subscribe to Hardware Feed</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="flex h-12 w-full rounded-xl border border-primary/10 bg-neutral-50 px-4 py-2 text-xs font-bold uppercase tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" 
              />
              <button className="bg-primary text-white px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-primary/90 transition-all shadow-lg active:scale-95">Sync</button>
            </div>
          </div>
        </div>
        
        <div className="mt-20 pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[9px] font-black uppercase tracking-[0.3em] text-muted-foreground">
            © {new Date().getFullYear()} ShopSync v2.0 Ecosystem. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-[9px] font-black uppercase tracking-widest text-muted-foreground/60">
            <span className="hover:text-primary cursor-pointer transition-colors">Compliance</span>
            <span className="hover:text-primary cursor-pointer transition-colors">Security</span>
            <span className="hover:text-primary cursor-pointer transition-colors">Global Hub</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

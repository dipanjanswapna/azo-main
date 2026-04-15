
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Store, 
  Package, 
  ShoppingBag, 
  TrendingUp, 
  AlertTriangle,
  Scan,
  Users,
  Clock,
  LogOut,
  MapPin,
  ChevronRight,
  ClipboardList,
  Printer,
  RefreshCw
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { logoutRoleSession } from '@/lib/role-auth';

export default function OutletDashboard() {
  const router = useRouter();
  const { toast } = useToast();

  const handleLogout = async () => {
    await logoutRoleSession();
    toast({ title: "Personnel Signed Out", description: "Branch synchronization terminated." });
    router.push('/outlet/login');
  };

  const branchStats = [
    { label: 'Today\'s Sales', value: '$12,450', icon: TrendingUp, trend: '+12%', color: 'text-primary' },
    { label: 'Active Walk-ins', value: '42', icon: Users, trend: 'Normal', color: 'text-blue-500' },
    { label: 'Orders Staged', value: '18', icon: ShoppingBag, trend: 'High', color: 'text-emerald-500' },
    { label: 'Low Stock SKU', value: '5', icon: AlertTriangle, trend: 'Critical', color: 'text-amber-500' },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 p-4 md:p-8 font-headline">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b pb-8">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <div className="bg-primary p-2.5 rounded-xl shadow-xl shadow-primary/20">
                <Store size={24} className="text-white" />
              </div>
              <h1 className="text-2xl md:text-4xl font-black uppercase tracking-tighter text-primary">Outlet <span className="text-neutral-900">Workplace</span></h1>
            </div>
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">
              <MapPin size={12} className="text-primary" />
              <span>Dhaka Central Hub • ID: BR-SYNC-01 • Active Shift</span>
            </div>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="hidden lg:flex bg-white px-4 py-2 rounded-xl shadow-sm border items-center gap-3 h-12">
              <Clock size={16} className="text-primary" />
              <span className="text-[10px] font-black uppercase">Shift: 09:00 - 18:00</span>
            </div>
            <Button onClick={handleLogout} variant="outline" className="flex-1 md:flex-none rounded-xl border-primary text-primary hover:bg-primary/5 font-black uppercase text-[10px] h-12 px-6">
              <LogOut size={14} className="mr-2" /> End Shift
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {branchStats.map((s, i) => (
            <Card key={i} className="border-none shadow-xl rounded-2xl overflow-hidden bg-white group hover:scale-[1.02] transition-all cursor-default">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className={`bg-neutral-50 p-3 rounded-xl ${s.color} transition-colors group-hover:bg-primary group-hover:text-white`}>
                    <s.icon size={24} />
                  </div>
                  <Badge variant={s.trend === 'Critical' ? 'destructive' : 'secondary'} className="text-[8px] font-black uppercase rounded-full tracking-widest">{s.trend}</Badge>
                </div>
                <div className="mt-4 space-y-1">
                  <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">{s.label}</p>
                  <p className="text-3xl font-black text-neutral-900">{s.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Inventory Watchlist */}
          <Card className="lg:col-span-2 border-none shadow-2xl rounded-2xl overflow-hidden bg-white">
            <CardHeader className="bg-primary/5 p-6 flex flex-row items-center justify-between border-b border-primary/10">
              <div className="space-y-1">
                <CardTitle className="text-sm font-black uppercase tracking-widest text-primary">Inventory Protocol</CardTitle>
                <CardDescription className="text-[9px] font-bold uppercase tracking-tight text-muted-foreground">Critical SKU Restock Required</CardDescription>
              </div>
              <Button size="sm" className="bg-primary rounded-xl h-10 font-black uppercase text-[9px] tracking-widest shadow-lg">
                <Scan size={14} className="mr-2" /> SKU Scanner
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-primary/5">
                {[
                  { name: 'Sync Prime Headphones', sku: 'SP-H-100-BLK', stock: 2, status: 'Critical' },
                  { name: 'SyncWatch Pro 2', sku: 'SW-P2-200', stock: 4, status: 'Low' },
                  { name: 'MacBook Pro M3 Max', sku: 'MBP-M3-MAX', stock: 1, status: 'Critical' },
                  { name: 'Gaming Mouse G502', sku: 'LOG-G502', stock: 8, status: 'Stable' },
                  { name: 'Mechanical Keyboard K3', sku: 'KEY-K3-RGB', stock: 3, status: 'Low' },
                ].map((item, i) => (
                  <div key={i} className="p-5 flex items-center justify-between hover:bg-neutral-50/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-neutral-100 rounded-xl flex items-center justify-center border border-primary/5 shadow-inner">
                        <Package size={20} className="text-primary/40" />
                      </div>
                      <div>
                        <p className="text-xs md:text-sm font-black uppercase text-neutral-800">{item.name}</p>
                        <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">SKU: {item.sku}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-black ${item.status === 'Critical' ? 'text-destructive' : item.status === 'Low' ? 'text-amber-500' : 'text-primary'}`}>{item.stock} Units</p>
                      <p className="text-[8px] font-black uppercase opacity-40">{item.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Hub Actions */}
          <div className="space-y-6">
            <Card className="border-none shadow-2xl rounded-2xl overflow-hidden bg-primary text-white">
              <CardHeader className="p-6 border-b border-white/10">
                <CardTitle className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                  <ClipboardList size={18} /> Hub Protocols
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-2">
                {[
                  { label: 'Process Return SKU', desc: 'Warranty & QC Verification', icon: ShoppingBag },
                  { label: 'Inventory Sync', desc: 'Warehouse Synchronization', icon: RefreshCw },
                  { label: 'Print Label Sheets', desc: 'Generate SKU Stickers', icon: Printer },
                  { label: 'Daily Sales Report', desc: 'Generate Shift Summary', icon: TrendingUp },
                ].map((action, i) => (
                  <button key={i} className="w-full p-4 bg-white/10 hover:bg-white/20 rounded-xl text-left transition-all group flex items-center justify-between">
                    <div className="space-y-0.5">
                      <p className="text-[10px] font-black uppercase tracking-widest">{action.label}</p>
                      <p className="text-[9px] font-bold opacity-60 uppercase">{action.desc}</p>
                    </div>
                    <action.icon size={16} className="opacity-40 group-hover:opacity-100 transition-all" />
                  </button>
                ))}
              </CardContent>
            </Card>

            <Card className="border-none shadow-2xl rounded-2xl overflow-hidden bg-white p-6 relative overflow-hidden group">
              <div className="relative z-10 space-y-4">
                <h3 className="text-lg font-black uppercase tracking-tighter text-primary">Global Expansion</h3>
                <p className="text-[10px] font-bold text-muted-foreground leading-relaxed uppercase tracking-widest">A new flagship outlet is opening in Sylhet. Personnel transfer protocols are now active.</p>
                <Button className="w-full bg-neutral-900 hover:bg-black text-white rounded-xl font-black uppercase text-[10px] tracking-widest h-12">View Transfers</Button>
              </div>
              <Store size={120} className="absolute -bottom-8 -right-8 opacity-5 text-primary rotate-12 group-hover:rotate-0 transition-transform duration-700" />
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

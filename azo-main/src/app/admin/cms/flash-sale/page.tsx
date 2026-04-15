
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Zap, 
  Plus, 
  Clock, 
  Calendar, 
  Settings, 
  RefreshCw, 
  Trash2, 
  ShoppingBag,
  TrendingDown,
  Timer,
  AlertCircle
} from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

export default function FlashSaleCMS() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const products = [
    { id: '1', name: "Sync Prime Headphones", discount: 17, price: 249.99, stock: 45, sold: 12 },
    { id: '2', name: "SyncWatch Pro 2", discount: 20, price: 159.99, stock: 12, sold: 8 },
    { id: 'laptop-1', name: "MacBook Pro M3 Max", discount: 8, price: 3499.99, stock: 15, sold: 2 },
  ];

  return (
    <div className="p-4 md:p-8 space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-neutral-900">
            Flash <span className="text-orange-500">Editor</span>
          </h1>
          <p className="text-[10px] font-black uppercase text-neutral-400 tracking-[0.3em] ml-1">
            Urgency marketing and countdown manager
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button className="rounded-xl bg-orange-500 hover:bg-orange-600 h-12 px-8 font-black uppercase text-[10px] tracking-widest text-white shadow-lg shadow-orange-500/20">
            <Zap size={14} className="mr-2" /> Global Launch Protocol
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Campaign Monitor */}
        <Card className="lg:col-span-2 border-none shadow-sm rounded-xl overflow-hidden bg-white">
          <CardHeader className="bg-orange-50/50 border-b p-6 flex flex-row items-center justify-between">
            <div className="space-y-1">
              <CardTitle className="text-sm font-black uppercase tracking-widest text-orange-600 flex items-center gap-2">
                <Timer size={16} /> Active Flash Stream
              </CardTitle>
              <CardDescription className="text-[9px] font-bold uppercase tracking-tight">Real-time campaign performance</CardDescription>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="bg-emerald-50 text-emerald-600 border-none font-black uppercase tracking-widest text-[8px]">Protocol Live</Badge>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="p-6 border-b bg-orange-50/20 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <div className="space-y-1">
                  <p className="text-[9px] font-black uppercase tracking-widest text-neutral-400">Remaining Time</p>
                  <p className="text-2xl font-black text-neutral-900 tabular-nums">04:22:15:08</p>
                </div>
                <div className="w-px h-8 bg-neutral-200" />
                <div className="space-y-1">
                  <p className="text-[9px] font-black uppercase tracking-widest text-neutral-400">Campaign Sold</p>
                  <p className="text-2xl font-black text-neutral-900">128/500</p>
                </div>
              </div>
              <Button size="sm" variant="outline" className="rounded-xl border-orange-200 text-orange-600 font-black uppercase text-[9px] tracking-widest h-10 px-6">
                Extend Duration
              </Button>
            </div>

            <div className="divide-y divide-neutral-100">
              {products.map((p) => (
                <div key={p.id} className="p-6 flex flex-col md:flex-row items-center justify-between gap-6 hover:bg-neutral-50/50 transition-colors">
                  <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className="w-14 h-14 bg-neutral-100 rounded-xl overflow-hidden border shrink-0">
                      <img src={`https://picsum.photos/seed/${p.id}/100/100`} className="w-full h-full object-cover" alt={p.name} />
                    </div>
                    <div>
                      <h4 className="text-xs font-black uppercase tracking-tight text-neutral-800 truncate max-w-[200px]">{p.name}</h4>
                      <p className="text-[10px] font-bold text-orange-500 uppercase">Flash Discount: {p.discount}%</p>
                    </div>
                  </div>
                  
                  <div className="flex-1 w-full max-w-[240px] space-y-2">
                    <div className="flex justify-between text-[9px] font-black uppercase text-neutral-400">
                      <span>Inventory Stream</span>
                      <span className="text-neutral-900">{p.sold} / {p.stock + p.sold} Units</span>
                    </div>
                    <Progress value={(p.sold / (p.stock + p.sold)) * 100} className="h-1.5 bg-neutral-100" />
                  </div>

                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="h-9 w-9 text-neutral-400 hover:text-orange-600 rounded-xl">
                      <Settings size={16} />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-9 w-9 text-neutral-400 hover:text-red-600 rounded-xl">
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Flash Protocol Settings */}
        <div className="space-y-6">
          <Card className="border-none shadow-sm rounded-xl overflow-hidden bg-white">
            <CardHeader className="bg-neutral-50/50 border-b p-6">
              <CardTitle className="text-sm font-black uppercase tracking-widest text-neutral-900 flex items-center gap-2">
                <Settings size={16} /> Protocol Config
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 ml-1">Campaign Title</label>
                <Input defaultValue="Global Flash Protocol" className="h-12 rounded-xl font-bold text-xs" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 ml-1">Start Date</label>
                  <div className="h-12 bg-neutral-50 border border-neutral-200 rounded-xl px-4 flex items-center gap-3 text-neutral-400">
                    <Calendar size={14} />
                    <span className="text-[10px] font-bold">2024-05-20</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 ml-1">End Date</label>
                  <div className="h-12 bg-neutral-50 border border-neutral-200 rounded-xl px-4 flex items-center gap-3 text-neutral-400">
                    <Calendar size={14} />
                    <span className="text-[10px] font-bold">2024-05-25</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-orange-50 rounded-xl border border-orange-100 flex items-start gap-3">
                <AlertCircle className="text-orange-500 shrink-0" size={16} />
                <p className="text-[9px] font-bold text-orange-600 uppercase leading-relaxed tracking-tight">
                  High urgency visual cues will be activated on all product cards featured in this stream.
                </p>
              </div>

              <Button className="w-full h-14 bg-orange-500 text-white hover:bg-orange-600 rounded-xl font-black uppercase tracking-widest text-[10px] shadow-lg shadow-orange-500/20">
                Synchronize Protocol
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-neutral-900 rounded-xl p-6 text-white relative overflow-hidden group">
            <div className="relative z-10 space-y-4">
              <div className="flex items-center gap-2 bg-white/10 w-fit px-3 py-1 rounded-full border border-white/10">
                <TrendingDown size={14} className="text-orange-500" />
                <span className="text-[9px] font-black uppercase tracking-widest">Revenue Sync</span>
              </div>
              <h3 className="text-lg font-black uppercase tracking-tighter">Flash Impact</h3>
              <p className="text-[10px] font-bold opacity-80 leading-relaxed uppercase tracking-widest">Flash sales account for 42% of this week's global synchronization revenue.</p>
              <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10 rounded-xl font-black uppercase text-[10px] tracking-widest h-12">
                Download Analysis
              </Button>
            </div>
            <Zap size={140} className="absolute -bottom-8 -right-8 opacity-5 text-orange-500 rotate-12 group-hover:rotate-0 transition-transform duration-1000" />
          </Card>
        </div>
      </div>
    </div>
  );
}

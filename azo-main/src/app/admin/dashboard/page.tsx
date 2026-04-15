
"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ShieldAlert, 
  Users, 
  BarChart3, 
  Activity, 
  Cpu, 
  Database, 
  Globe, 
  Lock,
  RefreshCw,
  Zap,
  Terminal,
  ArrowUpRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { logoutRoleSession } from '@/lib/role-auth';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function AdminDashboard() {
  const router = useRouter();
  const { toast } = useToast();
  const stats = [
    { label: 'Global Revenue', value: '$1.2M', icon: BarChart3, color: 'text-pink-600', bg: 'bg-pink-50' },
    { label: 'Active Users', value: '42.5k', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'System Nodes', value: '128/128', icon: Cpu, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Uptime', value: '99.99%', icon: Activity, color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  const handleLogout = async () => {
    await logoutRoleSession();
    toast({ title: 'Session Ended', description: 'Admin account signed out.' });
    router.push('/admin/login');
  };

  return (
    <div className="p-4 md:p-8 space-y-8 animate-in fade-in duration-700">
      {/* Dashboard Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-neutral-900">
            System <span className="text-pink-600">Overview</span>
          </h1>
          <p className="text-[10px] font-black uppercase text-neutral-400 tracking-[0.3em] ml-1">
            Real-time heuristic synchronization protocol
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-xl border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-900 font-black uppercase text-[10px] tracking-widest h-12 px-6 shadow-sm">
            <RefreshCw size={14} className="mr-2 text-pink-600" /> Force Sync
          </Button>
          <Button onClick={handleLogout} variant="outline" className="rounded-xl border-pink-200 text-pink-600 hover:bg-pink-50 font-black uppercase text-[10px] tracking-widest h-12 px-6 shadow-sm">
            Sign Out
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <Card key={i} className="bg-white border-neutral-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className={cn(s.bg, "p-3 rounded-xl transition-colors group-hover:scale-110")}>
                  <s.icon className={s.color} size={24} />
                </div>
                <Badge className="bg-pink-50 text-pink-600 border-none text-[8px] font-black uppercase tracking-widest">Real-time</Badge>
              </div>
              <div className="mt-4 space-y-1">
                <p className="text-[10px] font-black uppercase text-neutral-400 tracking-widest">{s.label}</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-3xl font-black text-neutral-900">{s.value}</p>
                  <span className="text-[10px] font-bold text-emerald-600 flex items-center"><ArrowUpRight size={10} /> 12%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Security Incidents */}
        <Card className="lg:col-span-2 bg-white border-neutral-200 rounded-xl overflow-hidden shadow-sm">
          <CardHeader className="border-b border-neutral-100 bg-neutral-50/50 py-6">
            <CardTitle className="text-sm font-black uppercase tracking-widest text-pink-600 flex items-center gap-2">
              <Terminal size={16} /> Security Audit Log
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-neutral-100">
              {[
                { event: 'Unauthorized Access Blocked', node: 'Node-04', time: '2m ago', level: 'High', color: 'bg-red-500' },
                { event: 'Database Snapshot Complete', node: 'Core-DB', time: '15m ago', level: 'Low', color: 'bg-emerald-500' },
                { event: 'Personnel Login: ROOT-ADMIN-01', node: 'Secure-Portal', time: '1h ago', level: 'Info', color: 'bg-blue-500' },
                { event: 'API Rate Limit Triggered', node: 'Gateway-01', time: '2h ago', level: 'Med', color: 'bg-pink-500' },
                { event: 'System Optimization Initiated', node: 'Cloud-Sync', time: '4h ago', level: 'Info', color: 'bg-blue-500' },
              ].map((log, i) => (
                <div key={i} className="p-5 flex items-center justify-between hover:bg-neutral-50 transition-colors cursor-default">
                  <div className="flex items-center gap-4">
                    <div className={cn("w-2 h-2 rounded-full", log.color, log.level === 'High' && 'animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)]')} />
                    <div>
                      <p className="text-xs md:text-sm font-bold text-neutral-900 uppercase tracking-tight">{log.event}</p>
                      <p className="text-[9px] font-black uppercase text-neutral-400 tracking-widest">{log.node} • {log.time}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="border-neutral-200 text-[8px] font-black uppercase hidden sm:flex text-neutral-500">{log.level}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* System Health */}
        <Card className="bg-white border-neutral-200 rounded-xl overflow-hidden shadow-sm">
          <CardHeader className="border-b border-neutral-100 bg-neutral-50/50 py-6">
            <CardTitle className="text-sm font-black uppercase tracking-widest text-pink-600 flex items-center gap-2">
              <Activity size={16} /> Node Health
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            {[
              { label: 'Compute Engine', value: 85, icon: Cpu, color: 'bg-pink-600' },
              { label: 'Mainframe Database', value: 42, icon: Database, color: 'bg-red-500' },
              { label: 'Global CDN', value: 98, icon: Globe, color: 'bg-blue-600' },
              { label: 'Vault Encryption', value: 100, icon: Lock, color: 'bg-emerald-600' },
            ].map((node, i) => (
              <div key={i} className="space-y-3">
                <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest">
                  <div className="flex items-center gap-2">
                    <node.icon size={14} className="text-pink-600" />
                    <span className="text-neutral-600">{node.label}</span>
                  </div>
                  <span className={cn(node.value < 50 ? "text-red-500" : "text-neutral-900")}>{node.value}%</span>
                </div>
                <div className="h-1.5 bg-neutral-100 rounded-full overflow-hidden border border-neutral-200">
                  <div 
                    className={cn(
                      "h-full transition-all duration-1000",
                      node.color
                    )} 
                    style={{ width: `${node.value}%` }} 
                  />
                </div>
              </div>
            ))}
            
            <div className="pt-6">
              <Button className="w-full h-14 bg-pink-600 text-white hover:bg-pink-700 rounded-xl font-black uppercase text-[10px] tracking-widest shadow-lg transition-all active:scale-95 group">
                <Zap size={14} className="mr-2 fill-current group-hover:animate-pulse" /> Optimize Performance
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

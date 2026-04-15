
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Target, 
  TrendingUp, 
  Briefcase, 
  Users, 
  DollarSign,
  ChevronRight,
  LogOut,
  Calendar,
  MessageCircle,
  FileText,
  Clock,
  MapPin,
  Zap
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { logoutRoleSession } from '@/lib/role-auth';

export default function SalesmanDashboard() {
  const router = useRouter();
  const { toast } = useToast();

  const handleLogout = async () => {
    await logoutRoleSession();
    toast({ title: "Pipeline Closed", description: "Sales associate profile desynchronized." });
    router.push('/salesman/login');
  };

  const performance = [
    { label: 'Monthly Target', value: '$85k / $100k', icon: Target, progress: 85, color: 'text-blue-600' },
    { label: 'Sync Commissions', value: '$4,250', icon: DollarSign, progress: 100, color: 'text-emerald-600' },
    { label: 'Active Leads', value: '24', icon: Users, progress: 60, color: 'text-purple-600' },
    { label: 'Deal Close Rate', value: '18%', icon: TrendingUp, progress: 18, color: 'text-orange-600' },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 p-4 md:p-8 font-headline">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b pb-8">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2.5 rounded-xl shadow-xl shadow-blue-600/20">
                <Target size={24} className="text-white" />
              </div>
              <h1 className="text-2xl md:text-4xl font-black uppercase tracking-tighter text-blue-600">Sales <span className="text-neutral-900">Specialist Hub</span></h1>
            </div>
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">
              <MapPin size={12} className="text-blue-600" />
              <span>Territory: Dhaka Metro • ID: AGENT-TEST-99 • Active Pipeline</span>
            </div>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="hidden lg:flex bg-white px-4 py-2 rounded-xl shadow-sm border items-center gap-3 h-12">
              <Clock size={16} className="text-blue-600" />
              <span className="text-[10px] font-black uppercase">Quota Ends: 12 Days</span>
            </div>
            <Button onClick={handleLogout} variant="outline" className="flex-1 md:flex-none rounded-xl border-blue-600 text-blue-600 hover:bg-blue-50 font-black uppercase text-[10px] h-12 px-6">
              <LogOut size={14} className="mr-2" /> Close Hub
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {performance.map((s, i) => (
            <Card key={i} className="border-none shadow-xl rounded-2xl overflow-hidden bg-white hover:scale-[1.02] transition-all cursor-default">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`bg-neutral-50 p-3 rounded-xl ${s.color}`}>
                    <s.icon size={24} />
                  </div>
                  <Badge variant="outline" className="border-blue-100 text-blue-600 text-[8px] font-black uppercase tracking-widest">Real-time</Badge>
                </div>
                <div className="space-y-3">
                  <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">{s.label}</p>
                  <p className="text-2xl font-black text-neutral-900">{s.value}</p>
                  <div className="h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600 transition-all duration-1000" style={{ width: `${s.progress}%` }} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Active Leads / Clients */}
          <Card className="lg:col-span-2 border-none shadow-2xl rounded-2xl overflow-hidden bg-white">
            <CardHeader className="bg-blue-50/50 p-6 flex flex-row items-center justify-between border-b border-blue-100">
              <div className="space-y-1">
                <CardTitle className="text-sm font-black uppercase tracking-widest text-blue-600">Active High-Value Leads</CardTitle>
                <CardDescription className="text-[9px] font-bold uppercase tracking-tight text-muted-foreground">Immediate Sync Required</CardDescription>
              </div>
              <Button size="sm" className="bg-blue-600 rounded-xl h-10 font-black uppercase text-[9px] tracking-widest shadow-lg">
                <Briefcase size={14} className="mr-2" /> New Deal
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-blue-50">
                {[
                  { name: 'Apex Solutions', value: '$12,000', status: 'Negotiation', date: 'Exp. 2 days' },
                  { name: 'Tech Vision Dhaka', value: '$45,000', status: 'Proposal Sent', date: 'Exp. 5 days' },
                  { name: 'Global Hub Ltd.', value: '$8,500', status: 'Initial Contact', date: 'Exp. 1 week' },
                  { name: 'Creative Studio', value: '$2,400', status: 'Closed-Won', date: 'Sync Complete' },
                  { name: 'Dhaka Tech Univ', value: '$18,900', status: 'In Review', date: 'Exp. 3 days' },
                ].map((lead, i) => (
                  <div key={i} className="p-5 flex items-center justify-between hover:bg-blue-50/30 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-white border-2 border-blue-100 flex items-center justify-center font-black text-blue-600 text-xs shadow-sm">
                        {lead.name[0]}
                      </div>
                      <div>
                        <p className="text-xs md:text-sm font-black uppercase text-neutral-800">{lead.name}</p>
                        <p className="text-[9px] font-bold text-blue-600/60 uppercase tracking-widest">{lead.status}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-black text-neutral-900">{lead.value}</p>
                      <p className="text-[8px] font-black uppercase opacity-40">{lead.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Access Pipeline Actions */}
          <div className="space-y-6">
            <Card className="border-none shadow-2xl rounded-2xl overflow-hidden bg-white">
              <CardHeader className="p-6 border-b bg-neutral-50/50">
                <CardTitle className="text-sm font-black uppercase tracking-widest text-blue-600">Agent Workplace</CardTitle>
              </CardHeader>
              <CardContent className="p-4 grid gap-2">
                <Button variant="ghost" className="w-full justify-start h-14 rounded-xl font-black uppercase text-[10px] tracking-widest gap-4 hover:bg-blue-50 transition-all">
                  <div className="bg-blue-600/10 p-2 rounded-lg text-blue-600"><FileText size={18} /></div>
                  Generate Proposal
                </Button>
                <Button variant="ghost" className="w-full justify-start h-14 rounded-xl font-black uppercase text-[10px] tracking-widest gap-4 hover:bg-blue-50 transition-all">
                  <div className="bg-blue-600/10 p-2 rounded-lg text-blue-600"><Calendar size={18} /></div>
                  Schedule Sync
                </Button>
                <Button variant="ghost" className="w-full justify-start h-14 rounded-xl font-black uppercase text-[10px] tracking-widest gap-4 hover:bg-blue-50 transition-all">
                  <div className="bg-blue-600/10 p-2 rounded-lg text-blue-600"><MessageCircle size={18} /></div>
                  Client Communication
                </Button>
              </CardContent>
            </Card>

            <Card className="border-none shadow-2xl rounded-2xl overflow-hidden bg-blue-600 text-white p-6 relative group">
              <div className="relative z-10 space-y-4">
                <h3 className="text-lg font-black uppercase tracking-tighter">Elite Status Protocol</h3>
                <p className="text-[10px] font-bold opacity-80 leading-relaxed uppercase tracking-widest">Reach $100k sales to unlock global territory bonuses and premium personnel perks.</p>
                <Button className="w-full bg-white text-blue-600 hover:bg-blue-50 rounded-xl font-black uppercase text-[10px] tracking-widest h-12 shadow-xl">
                  <Zap size={14} className="mr-2 fill-current" /> View Perks
                </Button>
              </div>
              <Target size={120} className="absolute -bottom-8 -right-8 opacity-10 rotate-12 group-hover:rotate-0 transition-transform duration-700" />
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

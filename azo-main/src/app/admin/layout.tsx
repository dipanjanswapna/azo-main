
"use client";

import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { Terminal, ShieldAlert, Zap } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-neutral-50 font-headline selection:bg-pink-500/30">
        <AdminSidebar />
        <SidebarInset className="flex flex-col bg-neutral-50 border-none">
          {/* Top Bar for Mobile/Desktop Content Trigger */}
          <header className="h-16 flex items-center justify-between px-6 border-b border-neutral-200 sticky top-0 bg-white/80 backdrop-blur-xl z-50">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="text-neutral-500 hover:text-pink-600 transition-colors" />
              <div className="h-4 w-px bg-neutral-200" />
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-neutral-400">
                <Terminal size={12} className="text-pink-600" />
                <span className="hidden sm:inline text-neutral-600">Node: Secure-Portal-01 • Active Stream</span>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="bg-pink-50 px-3 py-1 rounded-full border border-pink-100 flex items-center gap-2 shadow-sm">
                <span className="w-1.5 h-1.5 bg-pink-600 rounded-full animate-pulse" />
                <span className="text-[8px] font-black uppercase text-pink-600 tracking-widest">System Sync Active</span>
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}

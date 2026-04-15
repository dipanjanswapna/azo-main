
"use client";

import * as React from "react";
import { 
  LayoutDashboard, 
  Package, 
  Store, 
  Users, 
  ShieldAlert, 
  Settings, 
  LogOut, 
  Zap,
  Home,
  Layers,
  Sparkles,
  ChevronRight,
  Terminal,
  Activity,
  FileCode,
  FolderTree
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarRail,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useRouter, usePathname } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import Link from "next/link";

const NAV_ITEMS = [
  {
    label: "Core Operations",
    items: [
      { title: "Dashboard", icon: LayoutDashboard, url: "/admin/dashboard", color: "text-pink-600" },
      { title: "User Sync", icon: Users, url: "#", color: "text-blue-600" },
      { title: "Order Stream", icon: Zap, url: "#", color: "text-orange-500" },
    ],
  },
  {
    label: "CMS Editor",
    items: [
      { title: "Home Page", icon: Home, url: "/admin/cms/home", color: "text-pink-600" },
      { title: "Mother Categories", icon: Layers, url: "/admin/cms/categories", color: "text-blue-600" },
      { title: "Flash Sale Hub", icon: Sparkles, url: "/admin/cms/flash-sale", color: "text-orange-500" },
    ],
  },
  {
    label: "Dynamic Content System",
    items: [
      { title: "Category Settings", icon: FolderTree, url: "/admin/categories", color: "text-indigo-600" },
      { title: "Home Page Builder", icon: Layers, url: "/admin/home-sections", color: "text-violet-600" },
    ],
  },
  {
    label: "Inventory Control",
    items: [
      { title: "Product Catalog", icon: Package, url: "/admin/products", color: "text-emerald-600" },
      { title: "Upload Product", icon: FileCode, url: "/admin/products/upload", color: "text-pink-600" },
      { title: "Branch Nodes", icon: Store, url: "#", color: "text-pink-600" },
    ],
  },
  {
    label: "System Security",
    items: [
      { title: "Security Logs", icon: ShieldAlert, url: "#", color: "text-red-600" },
      { title: "Core Settings", icon: Settings, url: "#", color: "text-neutral-500" },
    ],
  },
];

export function AdminSidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();

  const handleLogout = () => {
    toast({ title: "Session Terminated", description: "Admin Core protocols deactivated." });
    router.push('/admin/login');
  };

  return (
    <Sidebar collapsible="icon" className="border-r border-neutral-200 bg-white text-neutral-900">
      <SidebarHeader className="p-4 border-b border-neutral-100">
        <div className="flex items-center gap-3">
          <div className="bg-pink-600 p-2 rounded-xl shrink-0 shadow-lg shadow-pink-600/20">
            <ShieldAlert size={20} className="text-white" />
          </div>
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="text-sm font-black uppercase tracking-tighter text-neutral-900">Admin <span className="text-pink-600">Core</span></span>
            <span className="text-[8px] font-black uppercase tracking-[0.2em] text-neutral-400">v4.2 Protocol</span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="bg-white scrollbar-none">
        {NAV_ITEMS.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel className="text-[9px] font-black uppercase tracking-[0.2em] text-neutral-400 px-4 mb-2">
              {group.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={pathname === item.url}
                      className={cn(
                        "h-11 px-4 transition-all duration-300 rounded-none border-l-2 border-transparent",
                        pathname === item.url ? "bg-pink-50 text-pink-600 border-pink-600" : "hover:bg-neutral-50 text-neutral-600 hover:text-neutral-900"
                      )}
                    >
                      <Link href={item.url} className="flex items-center gap-3">
                        <item.icon size={18} className={cn(pathname === item.url ? "text-pink-600" : item.color)} />
                        <span className="text-[11px] font-black uppercase tracking-widest">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-neutral-100 bg-neutral-50/50">
        <div className="flex items-center gap-3 mb-4 group-data-[collapsible=icon]:hidden">
          <Avatar className="h-9 w-9 border-2 border-pink-600/20 rounded-xl">
            <AvatarImage src="https://picsum.photos/seed/admin/100/100" />
            <AvatarFallback className="bg-pink-600 text-white font-black text-[10px]">AD</AvatarFallback>
          </Avatar>
          <div className="flex flex-col min-w-0">
            <span className="text-[10px] font-black text-neutral-900 truncate uppercase tracking-tight">ROOT-ADMIN-01</span>
            <span className="text-[8px] font-bold text-pink-600 uppercase tracking-widest">Global Master</span>
          </div>
        </div>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton 
              onClick={handleLogout}
              className="h-11 w-full bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-all rounded-xl border border-red-100"
            >
              <LogOut size={18} />
              <span className="text-[10px] font-black uppercase tracking-widest group-data-[collapsible=icon]:hidden">Terminate Session</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}

"use client";

import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  User, 
  ShoppingBag, 
  Heart, 
  Settings, 
  LogOut, 
  ChevronDown
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

export function UserMenu() {
  const { toast } = useToast();

  const handleLogout = () => {
    toast({
      title: "Logged Out",
      description: "Come back soon for more premium tech!",
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="outline-none">
        <div className="flex items-center gap-2 p-1 pr-2 rounded-full hover:bg-primary/5 transition-colors group">
          <Avatar className="h-8 w-8 border-2 border-primary/10 rounded-xl">
            <AvatarImage src="https://picsum.photos/seed/user/100/100" />
            <AvatarFallback className="bg-primary text-white text-[10px] font-black">JD</AvatarFallback>
          </Avatar>
          <div className="hidden md:flex flex-col items-start leading-none">
            <span className="text-[10px] font-black uppercase tracking-tighter text-primary">John Doe</span>
            <span className="text-[8px] font-black uppercase text-muted-foreground opacity-60">Gold Member</span>
          </div>
          <ChevronDown size={14} className="text-primary/40 group-hover:text-primary transition-colors" />
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56 p-2 mt-2 rounded-2xl shadow-2xl border-none bg-white z-[210]" align="end">
        <DropdownMenuLabel className="px-3 py-2">
          <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Account Hub</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-primary/5" />
        
        <DropdownMenuItem asChild className="rounded-xl focus:bg-primary/5 cursor-pointer py-3">
          <Link href="/profile" className="flex items-center gap-3">
            <User size={16} className="text-primary" />
            <span className="text-xs font-black uppercase tracking-tight">My Profile</span>
          </Link>
        </DropdownMenuItem>
        
        <DropdownMenuItem asChild className="rounded-xl focus:bg-primary/5 cursor-pointer py-3">
          <Link href="/orders" className="flex items-center gap-3">
            <ShoppingBag size={16} className="text-primary" />
            <span className="text-xs font-black uppercase tracking-tight">Orders History</span>
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem asChild className="rounded-xl focus:bg-primary/5 cursor-pointer py-3">
          <Link href="/wishlist" className="flex items-center gap-3">
            <Heart size={16} className="text-primary" />
            <span className="text-xs font-black uppercase tracking-tight">Saved Items</span>
          </Link>
        </DropdownMenuItem>

        <DropdownMenuSeparator className="bg-primary/5" />
        
        <DropdownMenuItem asChild className="rounded-xl focus:bg-primary/5 cursor-pointer py-3">
          <Link href="/settings" className="flex items-center gap-3">
            <Settings size={16} className="text-primary" />
            <span className="text-xs font-black uppercase tracking-tight">Settings</span>
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem onClick={handleLogout} className="rounded-xl focus:bg-destructive/5 cursor-pointer py-3 text-destructive">
          <div className="flex items-center gap-3">
            <LogOut size={16} />
            <span className="text-xs font-black uppercase tracking-tight">Sign Out</span>
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
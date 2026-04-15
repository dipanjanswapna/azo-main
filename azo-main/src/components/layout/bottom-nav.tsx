
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Store, Heart, User, Clapperboard } from 'lucide-react';
import { cn } from '@/lib/utils';

export function BottomNav() {
  const pathname = usePathname();

  const navItems = [
    { label: 'Home', icon: Home, href: '/' },
    { label: 'Shop', icon: Store, href: '/shop' },
    { label: 'Studio', icon: Clapperboard, href: '/studio' },
    { label: 'Wishlist', icon: Heart, href: '#' },
    { label: 'Account', icon: User, href: '#' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-primary/10 shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.1)] pb-safe">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const isActive = (item.href !== '#' && (pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href))));
          const Icon = item.icon;

          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "relative flex flex-col items-center justify-center flex-1 gap-1 transition-all duration-300 active:scale-90",
                isActive ? "text-primary" : "text-muted-foreground hover:text-primary/70"
              )}
            >
              <div className="relative">
                <Icon 
                  size={24} 
                  strokeWidth={isActive ? 2.5 : 2}
                  className={cn("transition-transform duration-300", isActive && "scale-110")}
                />
              </div>
              <span className={cn(
                "text-[10px] font-black tracking-tight uppercase transition-all duration-300",
                isActive ? "opacity-100" : "opacity-70"
              )}>
                {item.label}
              </span>
              {isActive && (
                <div className="absolute -bottom-1 w-1.5 h-1.5 bg-primary rounded-full animate-in fade-in zoom-in-50 duration-500" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

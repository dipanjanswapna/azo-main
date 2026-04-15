
"use client";

import { usePathname } from 'next/navigation';
import { Header } from './header';
import { CategoryBar } from './category-bar';
import { Footer } from './footer';
import { BottomNav } from './bottom-nav';
import { ChatBot } from '@/components/ai/chat-bot';

export function NavShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // Define panel routes where the main store shell should be hidden
  const isPanel = pathname?.startsWith('/admin') || 
                  pathname?.startsWith('/outlet') || 
                  pathname?.startsWith('/salesman') || 
                  pathname?.startsWith('/affiliate');

  if (isPanel) {
    return (
      <main className="flex-1 flex flex-col min-h-screen">
        {children}
      </main>
    );
  }

  return (
    <>
      <Header />
      <CategoryBar />
      <main className="flex-1 pb-20 md:pb-0">
        {children}
      </main>
      <BottomNav />
      <Footer />
      <ChatBot />
    </>
  );
}


import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from './lib/cart-context';
import { NavShell } from '@/components/layout/nav-shell';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'ShopSync v2.0 | Simple & Accessible',
  description: 'The premium tech marketplace for everyone, everywhere.',
};

import { I18nProvider } from '@/lib/i18n';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <head>
        {/* System font stack used, no external font imports required */}
      </head>
      <body className="font-body antialiased min-h-screen flex flex-col bg-background text-foreground">
        <I18nProvider>
          <CartProvider>
            <NavShell>
              {children}
            </NavShell>
            <Toaster />
          </CartProvider>
        </I18nProvider>
      </body>
    </html>
  );
}

'use client';

import { Sidebar, SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { Header } from './header';
import { Footer } from './footer';
import { SidebarItems } from './sidebar-items';
import { usePathname } from 'next/navigation';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const showSidebar = pathname.startsWith('/products');

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        {showSidebar && (
          <Sidebar variant="sidebar" collapsible="icon" className="bg-sidebar-background text-sidebar-foreground">
            <SidebarItems />
          </Sidebar>
        )}
        <SidebarInset className="bg-background">
          <Header />
          <main className="flex-1 p-4 sm:p-6 lg:p-8" key={pathname}>
            {children}
          </main>
          <Footer />
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}

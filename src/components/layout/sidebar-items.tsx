'use client';
import { usePathname, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { categories } from '@/lib/data';
import Image from 'next/image';

export function SidebarItems() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get('category');

  return (
    <>
      <SidebarHeader className="hidden md:flex">
        <Link href="/" className="flex items-center gap-2 font-headline text-lg font-bold text-sidebar-primary-foreground">
           <Image src="/ecolux-logo.png" alt="Ecolux Logo" width={140} height={40} className="object-contain" />
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Categorías</SidebarGroupLabel>
          <SidebarMenu>
            {categories.map((category) => {
              const categorySlug = new URLSearchParams(category.href.split('?')[1]).get('category');
              const isActive = pathname === '/products' && currentCategory === categorySlug;
              
              return (
                <SidebarMenuItem key={category.name}>
                  <Link href={category.href} className="w-full" passHref>
                    <SidebarMenuButton asChild isActive={isActive} tooltip={category.name}>
                      <span>{category.name}</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </>
  );
}

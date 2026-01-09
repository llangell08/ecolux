import Link from 'next/link';
import { MainNav } from './main-nav';
import { SidebarTrigger } from '../ui/sidebar';
import Image from 'next/image';

export function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <div className="flex items-center gap-2">
        <div className="md:hidden">
          <SidebarTrigger />
        </div>
        <Link href="/" className="flex items-center gap-2 font-headline text-lg font-bold text-primary">
          <Image src="/ecolux-logo.png" alt="Ecolux Logo" width={140} height={40} className="object-contain" />
        </Link>
      </div>
      <div className="flex flex-1 items-center justify-end">
        <MainNav />
      </div>
    </header>
  );
}

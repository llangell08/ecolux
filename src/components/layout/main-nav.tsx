'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { LogOut, Menu, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUser } from '@/firebase';
import { getAuth, signOut } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';
import { EcoluxLogo } from '../ecolux-logo';

const navLinks = [
  { href: '/', label: 'Inicio' },
  { href: '/products', label: 'Productos' },
  { href: '/about', label: 'Sobre Nosotros' },
  { href: '/contact', label: 'Contacto' },
];

export function MainNav() {
  const pathname = usePathname();
  const { user, isLoading } = useUser();
  const { toast } = useToast();

  const handleSignOut = async () => {
    try {
      await signOut(getAuth());
      toast({
        title: 'Sesión cerrada',
        description: 'Has cerrado sesión exitosamente.',
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudo cerrar la sesión.',
      });
    }
  };

  return (
    <>
      <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
        {navLinks.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              'transition-colors hover:text-foreground/80',
              pathname === href ? 'text-foreground' : 'text-foreground/60'
            )}
          >
            {label}
          </Link>
        ))}
        {!isLoading &&
          (user ? (
            <>
              <Link
                href="/admin/dashboard"
                className={cn(
                  'transition-colors hover:text-foreground/80',
                  pathname === '/admin/dashboard' ? 'text-foreground' : 'text-foreground/60'
                )}
              >
                Dashboard
              </Link>
              <Button variant="ghost" size="icon" onClick={handleSignOut}>
                <LogOut className="h-5 w-5" />
                <span className="sr-only">Cerrar sesión</span>
              </Button>
            </>
          ) : (
            <Button asChild variant="ghost" size="icon">
              <Link href="/login">
                <User className="h-5 w-5" />
                <span className="sr-only">Iniciar sesión</span>
              </Link>
            </Button>
          ))}
      </nav>
      <div className="md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <nav className="grid gap-6 text-lg font-medium">
              <Link href="/" className="flex items-center gap-2 font-headline text-lg font-bold text-primary">
                 <EcoluxLogo className="h-10 w-auto" />
              </Link>
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={cn('hover:text-foreground', pathname === href ? 'text-foreground' : 'text-muted-foreground')}
                >
                  {label}
                </Link>
              ))}
                {!isLoading &&
          (user ? (
            <>
              <Link
                href="/admin/dashboard"
                className={cn('hover:text-foreground', pathname === '/admin/dashboard' ? 'text-foreground' : 'text-muted-foreground')}
              >
                Dashboard
              </Link>
              <Button variant="ghost" onClick={handleSignOut} className='justify-start text-muted-foreground p-0 text-lg h-auto'>
                Cerrar sesión
              </Button>
            </>
          ) : (
             <Link
                href="/login"
                className='text-muted-foreground'
              >
                Iniciar sesión
              </Link>
          ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}

"use client";

import Link from 'next/link';
import { Car, User, History, Map as MapIcon, Sparkles } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', label: 'Ride', icon: Car },
  { href: '/history', label: 'History', icon: History },
  { href: '/ai-route', label: 'AI Route', icon: Sparkles },
  { href: '/profile', label: 'Profile', icon: User },
];

export function AppNavbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t sm:top-0 sm:bottom-auto sm:h-16 flex items-center justify-around px-4 shadow-lg sm:shadow-none">
      <div className="hidden sm:flex items-center gap-2 mr-auto">
        <Car className="h-6 w-6 text-primary" />
        <span className="font-bold text-primary text-xl">VoyageConnect</span>
      </div>
      <div className="flex w-full sm:w-auto items-center justify-around sm:gap-8 py-2 sm:py-0">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col sm:flex-row items-center gap-1 sm:gap-2 px-3 py-1 rounded-full transition-all duration-200",
                isActive 
                  ? "text-primary sm:bg-primary/10" 
                  : "text-muted-foreground hover:text-primary hover:bg-muted"
              )}
            >
              <Icon className={cn("h-5 w-5", isActive && "fill-current")} />
              <span className="text-[10px] sm:text-sm font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
      <div className="hidden sm:block ml-auto w-32" /> {/* Spacer */}
    </nav>
  );
}
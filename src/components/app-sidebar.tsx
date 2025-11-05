'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { ListChecks, ShoppingBag, Wand2 } from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';

export function AppSidebar() {
  const pathname = usePathname();
  const navItems = [
    {
      href: '/product-discovery',
      label: 'Product Discovery',
      icon: ShoppingBag,
    },
    { href: '/shopping-list', label: 'Shopping List', icon: ListChecks },
  ];

  return (
    <Sidebar collapsible="icon" className="bg-sidebar">
      <SidebarHeader className="border-b">
        <div className="flex items-center gap-2" data-testid="sidebar-header-content">
          <div
            className={cn(
              'flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground'
            )}
          >
            <Wand2 className="h-5 w-5" />
          </div>
          <span className="text-lg font-semibold tracking-tight">
            ShopSavvy
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map(item => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={{ children: item.label, side: 'right' }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}

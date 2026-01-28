'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import {
  BrainCircuit,
  Database,
  Home,
  Network,
  Sparkles,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Separator } from '../ui/separator';

const menuItems = [
  { href: '/', label: 'Dashboard', icon: Home },
  { href: '/explain', label: 'AI Explainer', icon: Sparkles },
];

const categoryItems = [
  { href: '/category/data-structures', label: 'Data Structures', icon: Database },
  { href: '/category/algorithms', label: 'Algorithms', icon: BrainCircuit },
  { href: '/category/system-design', label: 'System Design', icon: Network },
];


export function MainSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center justify-between">
            <Logo />
            <SidebarTrigger />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} passHref legacyBehavior>
                <SidebarMenuButton
                  as="a"
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
          <Separator className="my-2" />
           <p className="px-4 py-2 text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">Categories</p>
          {categoryItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href="#" passHref legacyBehavior>
                <SidebarMenuButton
                  as="a"
                  isActive={pathname.startsWith(item.href)}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}

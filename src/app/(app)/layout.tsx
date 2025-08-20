"use client";

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  LayoutDashboard,
  Sparkles,
  Youtube,
  ClipboardCheck,
  LineChart,
  Search,
  CreditCard,
  Settings,
  Bot,
} from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import React from "react";

const mainNavItems = [
  { href: "/app", icon: LayoutDashboard, label: "Dashboard", exact: true },
  { href: "/app/seo-assistant", icon: Sparkles, label: "AI SEO Assistant" },
  { href: "/app/analyzer", icon: Youtube, label: "Video Analyzer" },
  { href: "/app/audit", icon: ClipboardCheck, label: "Channel Audit" },
  { href: "/app/rank-tracker", icon: LineChart, label: "Rank Tracker" },
  { href: "/app/keywords", icon: Search, label: "Keyword Explorer" },
];

const bottomNavItems = [
    { href: "/app/billing", icon: CreditCard, label: "Billing" },
    { href: "/app/settings", icon: Settings, label: "Settings" },
];

const allNavItems = [...mainNavItems, ...bottomNavItems];

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const currentPage = allNavItems.slice().reverse().find(item => {
    if (item.exact) {
      return pathname === item.href;
    }
    return pathname.startsWith(item.href);
  });

  const isNavItemActive = (item: {href: string, exact?: boolean}) => {
    if (item.exact) {
      return pathname === item.href;
    }
    return pathname.startsWith(item.href);
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Bot className="h-8 w-8 text-primary" />
            <h1 className="text-xl font-semibold">TubeSEO</h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {mainNavItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={isNavItemActive(item)}
                  tooltip={{ children: item.label }}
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
        <SidebarFooter>
            <SidebarMenu>
                {bottomNavItems.map((item) => (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={isNavItemActive(item)}
                      tooltip={{ children: item.label }}
                    >
                      <Link href={item.href}>
                        <item.icon />
                        <span>{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
                <SidebarMenuItem>
                    <div className="flex items-center gap-2 p-2">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src="https://placehold.co/40x40.png" alt="@user" data-ai-hint="male avatar" />
                            <AvatarFallback>U</AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                            <span className="text-sm font-medium">User</span>
                            <span className="text-xs text-muted-foreground">Free Plan</span>
                        </div>
                    </div>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-4 border-b bg-card px-6">
            <SidebarTrigger className="md:hidden" />
            <h1 className="text-lg font-semibold md:text-xl">
                { currentPage?.label ?? "Dashboard" }
            </h1>
        </header>
        <main className="flex-1 overflow-auto p-4 md:p-6">
            {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

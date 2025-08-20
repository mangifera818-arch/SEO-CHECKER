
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
  SidebarMenuSub,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  LayoutDashboard,
  Sparkles,
  LineChart,
  Search,
  Settings,
  Bot,
  LogOut,
} from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import React from "react";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import AuthGuard from "@/components/AuthGuard";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import './globals.css';

const mainNavItems = [
  { href: "/", icon: LayoutDashboard, label: "Dashboard", exact: true },
  { href: "/seo-assistant", icon: Sparkles, label: "AI SEO Assistant" },
  { href: "/rank-tracker", icon: LineChart, label: "Rank Tracker" },
  { href: "/keywords", icon: Search, label: "Keyword Explorer" },
];

const bottomNavItems = [
    { href: "/settings", icon: Settings, label: "Settings" },
];

const allNavItems = [...mainNavItems, ...bottomNavItems];

function UserProfile() {
  const { user, signOut } = useAuth();

  if (!user) {
    return null;
  }

    return (
      <Collapsible>
        <div className="flex items-center gap-2 p-2">
            <Avatar className="h-8 w-8">
                <AvatarImage src={user.photoURL || "https://placehold.co/40x40.png"} alt={user.displayName || "User"} data-ai-hint="male avatar" />
                <AvatarFallback>{user.displayName?.[0] || 'U'}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
                <CollapsibleTrigger asChild>
                  <Button variant="ghost" className="p-0 h-auto justify-start">
                    <span className="text-sm font-medium">{user.displayName || 'User'}</span>
                  </Button>
                </CollapsibleTrigger>
            </div>
        </div>
        <CollapsibleContent>
            <SidebarMenuSub>
                <SidebarMenuSubButton onClick={signOut} size="sm">
                    <LogOut />
                    <span>Logout</span>
                </SidebarMenuSubButton>
            </SidebarMenuSub>
        </CollapsibleContent>
      </Collapsible>
    );
}

function AppContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const currentPage = allNavItems.slice().reverse().find(item => {
    if (item.exact) {
      return pathname === item.href;
    }
    return pathname.startsWith(item.href) && (pathname === item.href || pathname.charAt(item.href.length) === '/');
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
            <h1 className="text-xl font-semibold">seo check</h1>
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
                    <UserProfile />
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
            <AuthGuard>
              {children}
            </AuthGuard>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}


export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <AuthProvider>
          <AppContent>{children}</AppContent>
        </AuthProvider>
        <Toaster />
      </body>
    </html>
  );
}

import React from "react";
import { Link, useLocation } from "wouter";
import { Asterisk, Grid, UserCircle, Shield, CreditCard, BookOpen, LifeBuoy, Users, MessageSquare } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface AppLayoutProps {
  children: React.ReactNode;
  sidebarContent?: React.ReactNode;
}

export function AppLayout({ children, sidebarContent }: AppLayoutProps) {
  const [location] = useLocation();

  const defaultSidebarLinks = [
    { name: "Apps", icon: Grid, href: "/" },
    { name: "Account", icon: UserCircle, href: "/account" },
    { name: "Security", icon: Shield, href: "/security" },
    { name: "Plan & Billing", icon: CreditCard, href: "/billing" },
  ];

  const resourceLinks = [
    { name: "Getting Started", icon: BookOpen, href: "#" },
    { name: "Help Articles", icon: LifeBuoy, href: "#" },
    { name: "Hire an Expert", icon: Users, href: "#" },
    { name: "Knack Community", icon: MessageSquare, href: "#" },
  ];

  return (
    <div className="flex h-screen bg-background">
      <aside className="w-64 border-r bg-sidebar flex flex-col hidden md:flex shrink-0">
        <div className="p-4 border-b flex items-center gap-2">
          <div className="text-primary flex items-center justify-center">
            <Asterisk size={28} strokeWidth={3} />
          </div>
          <span className="text-xl font-bold tracking-tight">knack</span>
        </div>

        <div className="flex-1 overflow-y-auto flex flex-col">
          {sidebarContent ? (
            sidebarContent
          ) : (
            <div className="flex flex-col gap-8 py-6 px-4 flex-1">
              <nav className="space-y-1">
                {defaultSidebarLinks.map((link) => {
                  const isActive = location === link.href || (location.startsWith("/app") && link.href === "/");
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-primary/10 text-primary"
                          : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                      }`}
                      data-testid={`link-sidebar-${link.name.toLowerCase().replace(" & ", "-")}`}
                    >
                      <link.icon size={18} className={isActive ? "text-primary" : "text-muted-foreground"} />
                      {link.name}
                    </Link>
                  );
                })}
              </nav>

              <div>
                <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-3">
                  Resources
                </h4>
                <nav className="space-y-1">
                  {resourceLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
                      data-testid={`link-resource-${link.name.toLowerCase().replace(" ", "-")}`}
                    >
                      <link.icon size={18} className="text-muted-foreground" />
                      {link.name}
                    </a>
                  ))}
                </nav>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t shrink-0">
          <div className="flex items-center gap-3">
            <Avatar className="h-9 w-9 bg-primary/20 text-primary">
              <AvatarFallback className="font-semibold">M</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm font-medium leading-none">Mike Swindell</span>
              <span className="text-xs text-muted-foreground mt-1">Acme Healthcare</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden min-w-0">
        <header className="h-14 border-b flex items-center justify-between px-4 md:hidden">
          <div className="flex items-center gap-2 text-primary">
            <Asterisk size={24} strokeWidth={3} />
            <span className="font-bold">knack</span>
          </div>
          <Avatar className="h-8 w-8">
            <AvatarFallback>M</AvatarFallback>
          </Avatar>
        </header>

        <div className="flex-1 overflow-auto bg-gray-50/30">
          {children}
        </div>
      </main>
    </div>
  );
}

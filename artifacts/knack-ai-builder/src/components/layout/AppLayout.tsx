import React, { useState, createContext, useContext } from "react";
import { Link, useLocation } from "wouter";
import { Asterisk, Grid, UserCircle, Shield, CreditCard, BookOpen, LifeBuoy, Users, MessageSquare, ChevronLeft, ChevronRight } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

// ─── Sidebar context (collapsed state available to child sidebars) ─────────────

interface SidebarContextValue {
  collapsed: boolean;
  setCollapsed: (c: boolean) => void;
}

export const SidebarContext = createContext<SidebarContextValue>({
  collapsed: false,
  setCollapsed: () => {},
});

export function useSidebar() {
  return useContext(SidebarContext);
}

// ─── Layout ───────────────────────────────────────────────────────────────────

interface AppLayoutProps {
  children: React.ReactNode;
  sidebarContent?: React.ReactNode;
}

export function AppLayout({ children, sidebarContent }: AppLayoutProps) {
  const [location] = useLocation();
  const [collapsed, setCollapsed] = useState(false);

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
    <SidebarContext.Provider value={{ collapsed, setCollapsed }}>
      <div className="flex h-screen bg-background">

        {/* ── Sidebar ── */}
        <aside
          className={`${collapsed ? "w-14" : "w-64"} transition-[width] duration-200 ease-in-out border-r bg-sidebar flex flex-col hidden md:flex shrink-0 overflow-hidden`}
        >
          {/* Logo */}
          <div className={`h-14 border-b flex items-center shrink-0 ${collapsed ? "justify-center px-0" : "px-4 gap-2"}`}>
            <div className="text-primary flex items-center justify-center shrink-0">
              <Asterisk size={26} strokeWidth={3} />
            </div>
            {!collapsed && <span className="text-xl font-bold tracking-tight">knack</span>}
          </div>

          {/* Content area */}
          <div className="flex-1 overflow-y-auto flex flex-col min-h-0">
            {collapsed ? (
              /* ── Collapsed: icon-only strip ── */
              <div className="flex flex-col items-center gap-1 py-4 px-1.5">
                {defaultSidebarLinks.map((link) => {
                  const isActive = location === link.href || (location.startsWith("/app") && link.href === "/");
                  return (
                    <Link key={link.name} href={link.href}>
                      <button
                        title={link.name}
                        className={`w-9 h-9 flex items-center justify-center rounded-md transition-colors ${
                          isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                        }`}
                      >
                        <link.icon size={17} />
                      </button>
                    </Link>
                  );
                })}
                <div className="my-1 w-6 border-t border-gray-200" />
                {resourceLinks.map((link) => (
                  <a key={link.name} href={link.href} title={link.name}>
                    <button className="w-9 h-9 flex items-center justify-center rounded-md transition-colors text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
                      <link.icon size={17} />
                    </button>
                  </a>
                ))}
              </div>
            ) : (
              /* ── Expanded: full content ── */
              sidebarContent ? (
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
              )
            )}
          </div>

          {/* Footer: user + toggle */}
          <div className="border-t shrink-0">
            {/* User row */}
            {!collapsed && (
              <div className="px-4 pt-3 pb-1 flex items-center gap-3">
                <Avatar className="h-8 w-8 bg-primary/20 text-primary shrink-0">
                  <AvatarFallback className="font-semibold text-sm">M</AvatarFallback>
                </Avatar>
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-medium leading-none truncate">Mike Swindell</span>
                  <span className="text-xs text-muted-foreground mt-0.5 truncate">Acme Healthcare</span>
                </div>
              </div>
            )}
            {collapsed && (
              <div className="flex justify-center py-2">
                <Avatar className="h-8 w-8 bg-primary/20 text-primary">
                  <AvatarFallback className="font-semibold text-sm">M</AvatarFallback>
                </Avatar>
              </div>
            )}

            {/* Collapse toggle */}
            <div className={`pb-3 ${collapsed ? "flex justify-center" : "px-4"}`}>
              <button
                onClick={() => setCollapsed(!collapsed)}
                title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1.5 rounded-md hover:bg-sidebar-accent w-full justify-center"
              >
                {collapsed ? <ChevronRight size={15} /> : (
                  <>
                    <ChevronLeft size={15} />
                    <span>Collapse</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </aside>

        {/* ── Main ── */}
        <main className="flex-1 flex flex-col overflow-hidden min-w-0">
          {/* Mobile header */}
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
    </SidebarContext.Provider>
  );
}

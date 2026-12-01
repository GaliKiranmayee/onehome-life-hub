import { useQueryClient } from "@tanstack/react-query";
import { Link, getRouteApi, useNavigate, useRouterState } from "@tanstack/react-router";
import { Home, LogOut } from "lucide-react";
import { useState } from "react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { navItems } from "@/data/nav";
import { supabase } from "@/integrations/supabase/client";
import { accountInitials } from "@/lib/auth-forms";

const gate = getRouteApi("/_authenticated");

export function BrandMark({ className = "size-9" }: { className?: string }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-xl bg-brand text-primary-foreground ${className}`}>
      <Home className="size-[55%]" aria-hidden="true" />
    </span>
  );
}

export function AppSidebar() {
  const { state, setOpenMobile } = useSidebar();
  const collapsed = state === "collapsed";
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const account = gate.useRouteContext({ select: (c) => c.account });
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/auth", replace: true });
  }

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="p-3">
        <Link to="/" onClick={() => setOpenMobile(false)} className="flex items-center gap-3 overflow-hidden rounded-xl p-1">
          <BrandMark className={collapsed ? "size-8" : "size-9"} />
          {!collapsed && (
            <span className="min-w-0 leading-tight">
              <span className="block font-display text-lg font-semibold text-foreground">OneHome</span>
              <span className="block truncate text-[11px] text-muted-foreground">All Your Life, One Platform</span>
            </span>
          )}
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>My life</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {navItems.map((item) => (
                <SidebarMenuItem key={item.to}>
                  <SidebarMenuButton asChild isActive={pathname === item.to} tooltip={item.title} className="h-10 rounded-xl font-medium">
                    <Link to={item.to} onClick={() => setOpenMobile(false)}>
                      <item.icon className="size-4" aria-hidden="true" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="gap-2 p-3">
        <section aria-label="Your profile" className="flex items-center gap-3 overflow-hidden rounded-xl bg-sidebar-accent p-2">
          <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-brand text-xs font-semibold text-primary-foreground">
            {accountInitials(account)}
          </span>
          {!collapsed && (
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-sm font-medium text-foreground">{account.name || account.email}</span>
              <span className="block truncate text-[11px] text-muted-foreground">
                {account.name ? account.email : "Signed in"}
              </span>
            </span>
          )}
        </section>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={handleLogout} disabled={loggingOut} tooltip="Log out" className="h-10 rounded-xl font-medium">
              <LogOut className="size-4" aria-hidden="true" />
              <span>{loggingOut ? "Logging out…" : "Log out"}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

import { Link, useRouterState } from "@tanstack/react-router";
import { Home } from "lucide-react";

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
import { sampleUser } from "@/data/sample";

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
      <SidebarFooter className="p-3">
        <div className="flex items-center gap-3 overflow-hidden rounded-xl bg-sidebar-accent p-2">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand text-xs font-semibold text-primary-foreground">
            {sampleUser.initials}
          </span>
          {!collapsed && (
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-sm font-medium text-foreground">{sampleUser.fullName}</span>
              <span className="block text-[11px] text-muted-foreground">Sample profile</span>
            </span>
          )}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

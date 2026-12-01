import { Link, Outlet, createFileRoute, redirect, useRouterState } from "@tanstack/react-router";

import { AppSidebar, BrandMark } from "@/components/onehome/app-sidebar";
import { SampleBadge } from "@/components/onehome/bits";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { supabase } from "@/integrations/supabase/client";
import type { Account } from "@/lib/auth-forms";

// The login gate for every OneHome section. The session lives in the browser,
// so this layout only runs there (ssr: false) and re-checks the user with the sign-in service.
export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) throw redirect({ to: "/auth" });
    const fullName = data.user.user_metadata["full_name"];
    const account: Account = {
      id: data.user.id,
      email: data.user.email ?? "",
      name: typeof fullName === "string" ? fullName.trim() : "",
    };
    return { account };
  },
  pendingComponent: GatePending,
  component: AppLayout,
});

function GatePending() {
  return (
    <div className="grid min-h-screen place-items-center bg-background" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-3 text-sm text-muted-foreground">
        <BrandMark className="size-12 animate-pulse" />
        Opening OneHome…
      </div>
    </div>
  );
}

// Sections whose content is really saved to the account, so the "sample data" badge is hidden there.
const savedSections = ["/shopping"];

function AppLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        <AppSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 grid h-14 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b bg-background/85 px-3 backdrop-blur-md sm:px-6">
            <div className="flex min-w-0 items-center gap-2">
              <SidebarTrigger aria-label="Toggle menu" />
              <Link to="/" className="flex min-w-0 items-center gap-2 md:hidden">
                <BrandMark className="size-7 rounded-lg" />
                <span className="truncate font-display text-base font-semibold text-foreground">OneHome</span>
              </Link>
              <span className="hidden truncate text-sm text-muted-foreground md:inline">
                All Your Life, One Platform
              </span>
            </div>
            {savedSections.includes(pathname) ? <span /> : <SampleBadge>Preview · sample data</SampleBadge>}
          </header>
          <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
            <div className="mx-auto w-full max-w-6xl">
              <Outlet />
            </div>
          </main>
          <footer className="border-t px-4 py-4 text-center text-xs text-muted-foreground sm:px-6">
            Preview of OneHome. Your shopping list is saved to your account; the other sections show sample
            information that is not saved yet. Nothing here is medical advice.
          </footer>
        </div>
      </div>
    </SidebarProvider>
  );
}

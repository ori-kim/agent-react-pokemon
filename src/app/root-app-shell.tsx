import { Link, Outlet } from "@tanstack/react-router";

export function RootAppShell() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="border-border border-b">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
          <Link className="font-semibold text-sm" to="/">
            Agent React
          </Link>
          <Link
            className="font-medium text-muted-foreground text-sm hover:text-foreground"
            to="/pokemon"
          >
            Pokemon
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
}

import { createRootRoute } from "@tanstack/react-router";
import { RootAppShell } from "@/app/root-app-shell";

export const Route = createRootRoute({
  component: RootAppShell,
});

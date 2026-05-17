import { createFileRoute } from "@tanstack/react-router";
import { BoilerplateHomeView } from "@/views/boilerplate/home-view";

export const Route = createFileRoute("/")({
  component: BoilerplateHomeView,
});

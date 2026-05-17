import { createFileRoute } from "@tanstack/react-router";
import { PokemonDexView } from "@/views/pokemon/dex-view";

export const Route = createFileRoute("/pokemon")({
  component: PokemonDexView,
});

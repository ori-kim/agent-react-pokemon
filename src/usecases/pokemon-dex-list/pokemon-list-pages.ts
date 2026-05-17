import type { PokemonList, PokemonSummary } from "@/features/pokemon-catalog";

type MergedPokemonListPages = {
  count: number;
  items: PokemonSummary[];
  nextOffset: number | null;
};

export function mergePokemonListPages(pages: readonly PokemonList[]): MergedPokemonListPages {
  const lastPage = pages.at(-1);

  return {
    count: lastPage?.count ?? 0,
    items: pages.flatMap((page) => page.items),
    nextOffset: lastPage?.nextOffset ?? null,
  };
}

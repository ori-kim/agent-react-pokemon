import type { PokemonSummary } from "@/features/pokemon-catalog";

type PokemonListFilterInput = {
  bookmarkedPokemonIds: ReadonlySet<number>;
  items: readonly PokemonSummary[];
  query: string;
  showBookmarksOnly: boolean;
};

const normalizeSearchText = (value: string): string => value.trim().toLowerCase();

const pokemonMatchesQuery = (pokemon: PokemonSummary, normalizedQuery: string): boolean => {
  if (normalizedQuery.length === 0) return true;

  return [pokemon.displayName, pokemon.name, String(pokemon.id)].some((value) =>
    value.toLowerCase().includes(normalizedQuery),
  );
};

export function filterPokemonList({
  bookmarkedPokemonIds,
  items,
  query,
  showBookmarksOnly,
}: PokemonListFilterInput): PokemonSummary[] {
  const normalizedQuery = normalizeSearchText(query);

  return items.filter((pokemon) => {
    if (showBookmarksOnly && !bookmarkedPokemonIds.has(pokemon.id)) {
      return false;
    }

    return pokemonMatchesQuery(pokemon, normalizedQuery);
  });
}

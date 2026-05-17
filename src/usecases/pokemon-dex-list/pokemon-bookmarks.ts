import { useCallback, useEffect, useState } from "react";

const POKEMON_BOOKMARK_STORAGE_KEY = "agent-react:pokemon-dex:bookmarks";

const isValidPokemonId = (value: unknown): value is number =>
  Number.isInteger(value) && typeof value === "number" && value > 0;

const sortPokemonIds = (ids: Iterable<number>): number[] =>
  [...ids].sort((left, right) => left - right);

export function parsePokemonBookmarkIds(value: string | null | undefined): Set<number> {
  if (!value) return new Set();

  try {
    const parsed: unknown = JSON.parse(value);

    if (!Array.isArray(parsed)) return new Set();

    return new Set(sortPokemonIds(parsed.filter(isValidPokemonId)));
  } catch {
    return new Set();
  }
}

export function serializePokemonBookmarkIds(ids: ReadonlySet<number>): string {
  return JSON.stringify(sortPokemonIds(ids));
}

export function togglePokemonBookmarkId(ids: ReadonlySet<number>, pokemonId: number): Set<number> {
  const nextIds = new Set(ids);

  if (nextIds.has(pokemonId)) {
    nextIds.delete(pokemonId);
  } else {
    nextIds.add(pokemonId);
  }

  return new Set(sortPokemonIds(nextIds));
}

const readStoredPokemonBookmarkIds = (): Set<number> => {
  if (typeof window === "undefined") return new Set();

  return parsePokemonBookmarkIds(window.localStorage.getItem(POKEMON_BOOKMARK_STORAGE_KEY));
};

const writeStoredPokemonBookmarkIds = (ids: ReadonlySet<number>) => {
  if (typeof window === "undefined") return;

  window.localStorage.setItem(POKEMON_BOOKMARK_STORAGE_KEY, serializePokemonBookmarkIds(ids));
};

export function usePokemonBookmarks() {
  const [bookmarkedPokemonIds, setBookmarkedPokemonIds] = useState<ReadonlySet<number>>(
    () => new Set(),
  );

  useEffect(() => {
    setBookmarkedPokemonIds(readStoredPokemonBookmarkIds());
  }, []);

  const togglePokemonBookmark = useCallback((pokemonId: number) => {
    setBookmarkedPokemonIds((currentIds) => {
      const nextIds = togglePokemonBookmarkId(currentIds, pokemonId);
      writeStoredPokemonBookmarkIds(nextIds);

      return nextIds;
    });
  }, []);

  return {
    bookmarkedPokemonIds,
    togglePokemonBookmark,
  };
}

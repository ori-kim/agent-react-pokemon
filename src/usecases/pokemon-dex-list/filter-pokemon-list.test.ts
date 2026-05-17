import { describe, expect, it } from "vitest";
import type { PokemonSummary } from "@/features/pokemon-catalog";
import { filterPokemonList } from "./filter-pokemon-list";

const pokemons = [
  {
    displayName: "이상해씨",
    id: 1,
    name: "bulbasaur",
  },
  {
    displayName: "파이리",
    id: 4,
    name: "charmander",
  },
  {
    displayName: "피카츄",
    id: 25,
    name: "pikachu",
  },
] satisfies PokemonSummary[];

describe("filterPokemonList", () => {
  it("filters current catalog items by Korean display name, English name, or id", () => {
    expect(
      filterPokemonList({
        bookmarkedPokemonIds: new Set(),
        items: pokemons,
        query: "피카",
        showBookmarksOnly: false,
      }).map((pokemon) => pokemon.id),
    ).toEqual([25]);

    expect(
      filterPokemonList({
        bookmarkedPokemonIds: new Set(),
        items: pokemons,
        query: "char",
        showBookmarksOnly: false,
      }).map((pokemon) => pokemon.id),
    ).toEqual([4]);

    expect(
      filterPokemonList({
        bookmarkedPokemonIds: new Set(),
        items: pokemons,
        query: "1",
        showBookmarksOnly: false,
      }).map((pokemon) => pokemon.id),
    ).toEqual([1]);
  });

  it("can narrow the list to bookmarked pokemon before applying the text query", () => {
    expect(
      filterPokemonList({
        bookmarkedPokemonIds: new Set([4, 25]),
        items: pokemons,
        query: "파",
        showBookmarksOnly: true,
      }).map((pokemon) => pokemon.id),
    ).toEqual([4]);
  });
});

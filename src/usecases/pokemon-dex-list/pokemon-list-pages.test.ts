import { describe, expect, it } from "vitest";
import type { PokemonList } from "@/features/pokemon-catalog";
import { mergePokemonListPages } from "./pokemon-list-pages";

const createPage = (
  offset: number,
  nextOffset: number | null,
  previousOffset: number | null,
): PokemonList => ({
  count: 30,
  nextOffset,
  previousOffset,
  items: [
    {
      displayName: `포켓몬 ${offset + 1}`,
      id: offset + 1,
      name: `pokemon-${offset + 1}`,
    },
  ],
});

describe("mergePokemonListPages", () => {
  it("flattens infinite query pages while preserving total count and next offset", () => {
    expect(mergePokemonListPages([createPage(0, 12, null), createPage(12, 24, 0)])).toEqual({
      count: 30,
      items: [
        {
          displayName: "포켓몬 1",
          id: 1,
          name: "pokemon-1",
        },
        {
          displayName: "포켓몬 13",
          id: 13,
          name: "pokemon-13",
        },
      ],
      nextOffset: 24,
    });
  });
});

import { describe, expect, it } from "bun:test";
import { createPokemonCatalogQueryOptions } from "./pokemon-query-options";

describe("pokemon catalog query options", () => {
  it("wraps list procedure calls with a stable oRPC query key", async () => {
    const calls: unknown[] = [];
    const queries = createPokemonCatalogQueryOptions({
      list: async (input) => {
        calls.push(input);
        return {
          count: 1,
          nextOffset: null,
          previousOffset: null,
          items: [{ id: 25, name: "pikachu", displayName: "Pikachu" }],
        };
      },
      detail: async () => {
        throw new Error("detail should not be called");
      },
      rankDeck: async () => {
        throw new Error("rankDeck should not be called");
      },
    });

    const options = queries.list({ limit: 12, offset: 24 });

    expect(options.queryKey).toEqual([
      ["pokemonCatalog", "list"],
      { input: { limit: 12, offset: 24 }, type: "query" },
    ]);

    await expect(
      options.queryFn({
        client: undefined,
        meta: undefined,
        queryKey: options.queryKey,
        signal: new AbortController().signal,
      }),
    ).resolves.toEqual({
      count: 1,
      nextOffset: null,
      previousOffset: null,
      items: [{ id: 25, name: "pikachu", displayName: "Pikachu" }],
    });
    expect(calls).toEqual([{ limit: 12, offset: 24 }]);
  });

  it("exposes detail and deck ranking query options without business calculations", () => {
    const queries = createPokemonCatalogQueryOptions({
      list: async () => {
        throw new Error("list should not be called");
      },
      detail: async () => {
        throw new Error("detail should not be called");
      },
      rankDeck: async () => {
        throw new Error("rankDeck should not be called");
      },
    });

    expect(queries.detail({ idOrName: "pikachu" }).queryKey).toEqual([
      ["pokemonCatalog", "detail"],
      { input: { idOrName: "pikachu" }, type: "query" },
    ]);
    expect(
      queries.rankDeck({
        deck: [
          {
            pokemonId: 25,
            level: 50,
          },
        ],
      }).queryKey,
    ).toEqual([
      ["pokemonCatalog", "rankDeck"],
      {
        input: {
          deck: [
            {
              pokemonId: 25,
              level: 50,
            },
          ],
        },
        type: "query",
      },
    ]);
  });
});

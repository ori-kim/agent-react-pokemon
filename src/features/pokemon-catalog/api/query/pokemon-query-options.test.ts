import { QueryClient } from "@tanstack/react-query";
import { describe, expect, it } from "vitest";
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
    const queryClient = new QueryClient();

    const options = queries.list({ limit: 12, offset: 24 });

    expect(options.queryKey).toEqual([
      ["pokemonCatalog", "list"],
      { input: { limit: 12, offset: 24 }, type: "query" },
    ]);

    await expect(
      options.queryFn({
        client: queryClient,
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

  it("exposes infinite list query options that page by nextOffset", async () => {
    const calls: unknown[] = [];
    const queries = createPokemonCatalogQueryOptions({
      list: async (input) => {
        calls.push(input);
        const limit = input.limit ?? 12;
        const offset = input.offset ?? 0;

        return {
          count: 30,
          nextOffset: offset + limit < 30 ? offset + limit : null,
          previousOffset: offset > 0 ? offset - limit : null,
          items: [{ id: offset + 1, name: "pokemon", displayName: "Pokemon" }],
        };
      },
      detail: async () => {
        throw new Error("detail should not be called");
      },
      rankDeck: async () => {
        throw new Error("rankDeck should not be called");
      },
    });
    const queryClient = new QueryClient();

    const options = queries.infiniteList({ limit: 12 });

    expect(options.queryKey).toEqual([
      ["pokemonCatalog", "list", "infinite"],
      { input: { limit: 12 }, type: "infiniteQuery" },
    ]);

    const firstPage = await options.queryFn?.({
      client: queryClient,
      direction: "forward",
      meta: undefined,
      pageParam: 0,
      queryKey: options.queryKey,
      signal: new AbortController().signal,
    });

    if (!firstPage) {
      throw new Error("infinite list queryFn should be defined");
    }

    expect(firstPage).toEqual({
      count: 30,
      nextOffset: 12,
      previousOffset: null,
      items: [{ id: 1, name: "pokemon", displayName: "Pokemon" }],
    });
    expect(options.getNextPageParam(firstPage, [firstPage], 0, [0])).toBe(12);
    expect(calls).toEqual([{ limit: 12, offset: 0 }]);
  });
});

import { describe, expect, it } from "vitest";
import { createPokeApiAdapter } from "./pokeapi-adapter";

describe("PokeAPI adapter", () => {
  it("keeps the /api/v2 base path when building endpoint URLs", async () => {
    const requestedUrls: string[] = [];
    const fetcher: typeof fetch = async (input) => {
      requestedUrls.push(String(input));

      return Response.json({
        count: 0,
        next: null,
        previous: null,
        results: [],
      });
    };
    const adapter = createPokeApiAdapter({
      baseUrl: "https://pokeapi.co/api/v2",
      fetcher,
    });

    await adapter.listPokemon({ limit: 12, offset: 24 });

    expect(requestedUrls).toEqual(["https://pokeapi.co/api/v2/pokemon-species?limit=12&offset=24"]);
  });
});

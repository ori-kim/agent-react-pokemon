import { describe, expect, it } from "vitest";
import { createPokemonCatalogRouter } from "../../features/pokemon-catalog/server/router";
import { createPokemonCatalogRpcRequestHandler } from "./pokemon-catalog-rpc-fetch-handler";

describe("pokemon catalog Start RPC fetch handler", () => {
  it("serves pokemon catalog procedures through /api/rpc", async () => {
    const handleRequest = createPokemonCatalogRpcRequestHandler(
      createPokemonCatalogRouter({
        listPokemon: async () => ({
          count: 1,
          items: [{ id: 1, name: "bulbasaur", displayName: "Bulbasaur" }],
          nextOffset: null,
          previousOffset: null,
        }),
        getPokemonDetail: async () => {
          throw new Error("detail should not be called");
        },
        rankPokemonDeck: async () => {
          throw new Error("rankDeck should not be called");
        },
      }),
    );

    const response = await handleRequest(
      new Request("http://agent-react.test/api/rpc/list", {
        body: JSON.stringify({
          json: {
            limit: 24,
            offset: 0,
          },
        }),
        headers: {
          "content-type": "application/json",
        },
        method: "POST",
      }),
    );

    await expect(response.json()).resolves.toEqual({
      json: {
        count: 1,
        items: [{ id: 1, name: "bulbasaur", displayName: "Bulbasaur" }],
        nextOffset: null,
        previousOffset: null,
      },
    });
    expect(response.status).toBe(200);
  });
});

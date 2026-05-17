import { describe, expect, it } from "bun:test";
import { createPokemonCatalogClient } from "./client";

describe("pokemon catalog oRPC client", () => {
  it("calls the list procedure through the configured RPC endpoint", async () => {
    const requests: Array<{
      body: string;
      method: string;
      url: string;
    }> = [];
    const client = createPokemonCatalogClient({
      fetcher: async (input, init) => {
        const request = input instanceof Request ? input : new Request(input, init);

        requests.push({
          body: await request.clone().text(),
          method: request.method,
          url: request.url,
        });

        return Response.json({
          json: {
            count: 0,
            items: [],
            nextOffset: null,
            previousOffset: null,
          },
        });
      },
      url: "https://example.test/rpc",
    });

    await expect(client.list({ limit: 12, offset: 24 })).resolves.toEqual({
      count: 0,
      items: [],
      nextOffset: null,
      previousOffset: null,
    });
    expect(requests).toEqual([
      {
        body: '{"json":{"limit":12,"offset":24}}',
        method: "POST",
        url: "https://example.test/rpc/list",
      },
    ]);
  });
});

import { describe, expect, it } from "vitest";
import { createPokemonCatalogClient, resolvePokemonCatalogRpcUrl } from "./client";

describe("pokemon catalog oRPC client", () => {
  it("resolves the browser default RPC path against the current origin", () => {
    expect(resolvePokemonCatalogRpcUrl(undefined, "http://127.0.0.1:5190")).toBe(
      "http://127.0.0.1:5190/api/rpc",
    );
    expect(resolvePokemonCatalogRpcUrl("https://example.test/rpc")).toBe(
      "https://example.test/rpc",
    );
  });

  it("binds the default browser fetch function to globalThis", async () => {
    const originalFetch = globalThis.fetch;
    const requests: Array<{
      body: string;
      method: string;
      thisValue: unknown;
      url: string;
    }> = [];

    globalThis.fetch = async function fetchWithThisCheck(this: unknown, input, init) {
      const request = input instanceof Request ? input : new Request(input, init);

      requests.push({
        body: await request.clone().text(),
        method: request.method,
        thisValue: this,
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
    } as typeof fetch;

    try {
      const client = createPokemonCatalogClient({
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
          thisValue: globalThis,
          url: "https://example.test/rpc/list",
        },
      ]);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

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

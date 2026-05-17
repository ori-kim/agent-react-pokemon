import { createORPCClient } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import type { PokemonCatalogRouterClient } from "../server/router";

type PokemonCatalogClientOptions = {
  fetcher?: typeof globalThis.fetch;
  url?: string;
};

type BrowserGlobal = typeof globalThis & {
  location?: {
    origin?: string;
  };
};

const resolveBrowserOrigin = (): string | undefined => {
  const browserGlobal = globalThis as BrowserGlobal;

  return browserGlobal.location?.origin;
};

export const resolvePokemonCatalogRpcUrl = (
  url = "/api/rpc",
  origin = resolveBrowserOrigin(),
): string => {
  if (/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(url)) {
    return url;
  }

  if (origin) {
    return new URL(url, origin).toString();
  }

  return url;
};

const resolveDefaultFetch = (): typeof globalThis.fetch => globalThis.fetch.bind(globalThis);

export const createPokemonCatalogClient = ({
  fetcher = resolveDefaultFetch(),
  url = resolvePokemonCatalogRpcUrl(),
}: PokemonCatalogClientOptions = {}): PokemonCatalogRouterClient =>
  createORPCClient(
    new RPCLink({
      fetch: fetcher,
      url,
    }),
  );

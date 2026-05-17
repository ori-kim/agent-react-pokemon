import { createORPCClient } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import type { PokemonCatalogRouterClient } from "../server/router";

type PokemonCatalogClientOptions = {
  fetcher?: typeof fetch;
  url?: string;
};

export const createPokemonCatalogClient = ({
  fetcher = fetch,
  url = "/rpc",
}: PokemonCatalogClientOptions = {}): PokemonCatalogRouterClient =>
  createORPCClient(
    new RPCLink({
      fetch: fetcher,
      url,
    }),
  );

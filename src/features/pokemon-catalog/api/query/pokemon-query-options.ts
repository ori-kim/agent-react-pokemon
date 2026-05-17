import { createTanstackQueryUtils } from "@orpc/tanstack-query";
import type { PokemonCatalogRouterClient } from "../../server/router";
import { createPokemonCatalogClient } from "../client";
import type { PokemonDeckRankingInput, PokemonDetailInput, PokemonListInput } from "../schemas";

export type PokemonCatalogProcedureClient = PokemonCatalogRouterClient;

export const createPokemonCatalogQueryOptions = (client: PokemonCatalogProcedureClient) => {
  const utils = createTanstackQueryUtils(client, {
    path: ["pokemonCatalog"],
  });

  return {
    list: (input: PokemonListInput) =>
      utils.list.queryOptions({
        input,
      }),
    detail: (input: PokemonDetailInput) =>
      utils.detail.queryOptions({
        input,
      }),
    rankDeck: (input: PokemonDeckRankingInput) =>
      utils.rankDeck.queryOptions({
        input,
      }),
  };
};

export const pokemonCatalogQueryOptions = createPokemonCatalogQueryOptions(
  createPokemonCatalogClient(),
);

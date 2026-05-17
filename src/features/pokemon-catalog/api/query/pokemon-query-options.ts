import { createTanstackQueryUtils } from "@orpc/tanstack-query";
import { type InfiniteData, infiniteQueryOptions } from "@tanstack/react-query";
import type { PokemonCatalogRouterClient } from "../../server/router";
import { createPokemonCatalogClient } from "../client";
import type {
  PokemonDeckRankingInput,
  PokemonDetailInput,
  PokemonList,
  PokemonListInput,
} from "../schemas";

export type PokemonCatalogProcedureClient = PokemonCatalogRouterClient;

type PokemonInfiniteListInput = {
  limit: number;
};

export const createPokemonCatalogQueryOptions = (client: PokemonCatalogProcedureClient) => {
  const utils = createTanstackQueryUtils(client, {
    path: ["pokemonCatalog"],
  });

  return {
    list: (input: PokemonListInput) =>
      utils.list.queryOptions({
        input,
      }),
    infiniteList: ({ limit }: PokemonInfiniteListInput) => {
      const queryKey = [
        ["pokemonCatalog", "list", "infinite"],
        {
          input: { limit },
          type: "infiniteQuery",
        },
      ] as const;

      return infiniteQueryOptions<
        PokemonList,
        Error,
        InfiniteData<PokemonList, number>,
        typeof queryKey,
        number
      >({
        getNextPageParam: (lastPage) => lastPage.nextOffset ?? undefined,
        getPreviousPageParam: (firstPage) => firstPage.previousOffset ?? undefined,
        initialPageParam: 0,
        queryFn: ({ pageParam }) =>
          client.list({
            limit,
            offset: pageParam,
          }),
        queryKey,
      });
    },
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

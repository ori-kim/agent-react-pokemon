import { os, type RouterClient } from "@orpc/server";
import {
  pokemonDeckRankingInputSchema,
  pokemonDeckRankingOutputSchema,
  pokemonDetailInputSchema,
  pokemonDetailOutputSchema,
  pokemonListInputSchema,
  pokemonListOutputSchema,
} from "../api/schemas";
import { createPokeApiAdapter } from "./adapters/pokeapi/pokeapi-adapter";
import { createPokemonCatalogService, type PokemonCatalogService } from "./service";

export const createPokemonCatalogRouter = (service: PokemonCatalogService) => ({
  list: os
    .input(pokemonListInputSchema)
    .output(pokemonListOutputSchema)
    .handler(({ input }) => service.listPokemon(input)),
  detail: os
    .input(pokemonDetailInputSchema)
    .output(pokemonDetailOutputSchema)
    .handler(({ input }) => service.getPokemonDetail(input)),
  rankDeck: os
    .input(pokemonDeckRankingInputSchema)
    .output(pokemonDeckRankingOutputSchema)
    .handler(({ input }) => service.rankPokemonDeck(input)),
});

export const pokemonCatalogRouter = createPokemonCatalogRouter(
  createPokemonCatalogService({
    pokemonApi: createPokeApiAdapter(),
  }),
);

export type PokemonCatalogRouter = ReturnType<typeof createPokemonCatalogRouter>;
export type PokemonCatalogRouterClient = RouterClient<PokemonCatalogRouter>;

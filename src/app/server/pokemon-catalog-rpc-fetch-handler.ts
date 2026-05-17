import { onError } from "@orpc/server";
import { RPCHandler } from "@orpc/server/fetch";
import {
  type PokemonCatalogRouter,
  pokemonCatalogRouter,
} from "../../features/pokemon-catalog/server/router";

export const pokemonCatalogRpcPrefix = "/api/rpc";

export const createPokemonCatalogRpcRequestHandler = (router: PokemonCatalogRouter) => {
  const rpcHandler = new RPCHandler(router, {
    interceptors: [
      onError((error) => {
        console.error(error);
      }),
    ],
  });

  return async (request: Request): Promise<Response> => {
    const { response } = await rpcHandler.handle(request, {
      context: {},
      prefix: pokemonCatalogRpcPrefix,
    });

    return response ?? new Response("Not Found", { status: 404 });
  };
};

export const handlePokemonCatalogRpcRequest =
  createPokemonCatalogRpcRequestHandler(pokemonCatalogRouter);

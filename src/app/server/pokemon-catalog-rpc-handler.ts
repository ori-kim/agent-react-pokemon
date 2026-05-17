import { RPCHandler } from "@orpc/server/node";
import type { Connect } from "vite";
import { pokemonCatalogRouter } from "../../features/pokemon-catalog/server/router";

const rpcHandler = new RPCHandler(pokemonCatalogRouter);
type RpcRequest = Parameters<typeof rpcHandler.handle>[0];

export const handlePokemonCatalogRpc: Connect.NextHandleFunction = async (
  request,
  response,
  next,
) => {
  if (!request.url?.startsWith("/rpc")) {
    next();
    return;
  }

  try {
    const result = await rpcHandler.handle(request as RpcRequest, response, {
      prefix: "/rpc",
    });

    if (!result.matched) {
      next();
    }
  } catch (error) {
    next(error);
  }
};

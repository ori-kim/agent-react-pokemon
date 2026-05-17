import { createFileRoute } from "@tanstack/react-router";
import { handlePokemonCatalogRpcRequest } from "../../server/pokemon-catalog-rpc-fetch-handler";

export const Route = createFileRoute("/api/rpc/$")({
  server: {
    handlers: {
      ANY: ({ request }) => handlePokemonCatalogRpcRequest(request),
    },
  },
});

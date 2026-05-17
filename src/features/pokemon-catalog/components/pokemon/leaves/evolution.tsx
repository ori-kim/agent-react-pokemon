import { createLeaf } from "@/shared/composition/utils/compound-feature";
import type { PokemonDetail } from "../../../api/schemas";
import { PokemonEvolutionChain } from "../pokemon-evolution-chain";

export const pokemonEvolutionLeaf = createLeaf<PokemonDetail>()({
  data: ["evolutionChain"],
  component: ({ data }) => <PokemonEvolutionChain chain={data.evolutionChain} />,
});

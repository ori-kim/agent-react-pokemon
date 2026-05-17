import { createLeaf } from "@/shared/composition/utils/compound-feature";
import type { PokemonDetail } from "../../../api/schemas";
import { PokemonStatList } from "../pokemon-stat-list";

export const pokemonStatListLeaf = createLeaf<PokemonDetail>()({
  data: ["baseStats"],
  component: ({ data }) => <PokemonStatList stats={data.baseStats} />,
});

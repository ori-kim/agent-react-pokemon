import { createLeaf } from "@/shared/composition/utils/compound-feature";
import type { PokemonDetail } from "../../../api/schemas";
import { PokemonTypeBadge } from "../pokemon-type-badge";

export const pokemonTypeListLeaf = createLeaf<PokemonDetail>()({
  data: ["types"],
  component: ({ data }) => (
    <div className="flex flex-wrap gap-2">
      {data.types.map((type) => (
        <PokemonTypeBadge key={type.name} type={type} />
      ))}
    </div>
  ),
});

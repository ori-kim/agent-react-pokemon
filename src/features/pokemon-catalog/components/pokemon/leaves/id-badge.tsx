import { createLeaf } from "@/shared/composition/utils/compound-feature";
import { cn } from "@/shared/shadcn/utils";
import type { PokemonDetail } from "../../../api/schemas";

type PokemonIdBadgeProps = {
  className?: string;
};

export const pokemonIdBadgeLeaf = createLeaf<PokemonDetail>()<PokemonIdBadgeProps>()({
  data: ["id"],
  component: ({ data, props }) => (
    <span className={cn("font-bold text-red-950/50 text-xs", props.className)}>
      #{String(data.id).padStart(3, "0")}
    </span>
  ),
});

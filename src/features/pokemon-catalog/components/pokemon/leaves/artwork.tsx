import { createLeaf } from "@/shared/composition/utils/compound-feature";
import { cn } from "@/shared/shadcn/utils";
import type { PokemonDetail } from "../../../api/schemas";

type PokemonArtworkProps = {
  className?: string;
};

export const pokemonArtworkLeaf = createLeaf<PokemonDetail>()<PokemonArtworkProps>()({
  data: ["artwork", "displayName"],
  component: ({ data, props }) => {
    if (!data.artwork.official) {
      return null;
    }

    return (
      <img
        alt={`${data.displayName} 공식 일러스트`}
        className={cn(
          "size-full object-contain drop-shadow-[0_10px_0_rgb(47_33_24/0.18)]",
          props.className,
        )}
        src={data.artwork.official}
      />
    );
  },
});

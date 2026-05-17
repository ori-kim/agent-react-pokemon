import { createLeaf } from "@/shared/composition/utils/compound-feature";
import { cn } from "@/shared/shadcn/utils";
import type { PokemonDetail } from "../../../api/schemas";

type PokemonNameTitleProps = {
  as?: "h2" | "h3" | "span";
  className?: string;
};

export const pokemonNameTitleLeaf = createLeaf<PokemonDetail>()<PokemonNameTitleProps>()({
  data: ["displayName"],
  component: ({ data, props }) => {
    const titleClassName = cn("font-black text-4xl", props.className);

    if (props.as === "span") {
      return <span className={titleClassName}>{data.displayName}</span>;
    }

    if (props.as === "h3") {
      return <h3 className={titleClassName}>{data.displayName}</h3>;
    }

    return <h2 className={titleClassName}>{data.displayName}</h2>;
  },
});

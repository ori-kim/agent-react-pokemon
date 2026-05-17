import { createLeaf } from "@/shared/composition/utils/compound-feature";
import type { PokemonDetail } from "../../../api/schemas";

export const pokemonAbilitiesLeaf = createLeaf<PokemonDetail>()({
  data: ["abilities"],
  component: ({ data }) => (
    <ul className="grid gap-2">
      {data.abilities.map((ability) => (
        <li
          className="rounded border border-red-950/10 bg-[#f6e7bd] px-3 py-2 text-sm"
          key={ability.name}
        >
          <span className="font-semibold">{ability.displayName}</span>
          {ability.isHidden ? (
            <>
              {" "}
              <span className="ml-2 text-red-950/50 text-xs">숨겨진 특성</span>
            </>
          ) : null}
        </li>
      ))}
    </ul>
  ),
});

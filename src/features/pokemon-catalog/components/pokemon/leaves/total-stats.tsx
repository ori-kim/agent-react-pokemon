import { createLeaf } from "@/shared/composition/utils/compound-feature";
import type { PokemonDetail } from "../../../api/schemas";

export const pokemonTotalStatsLeaf = createLeaf<PokemonDetail>()({
  data: ["totalBaseStats"],
  component: ({ data }) => (
    <div className="rounded border border-red-950/15 bg-yellow-200 px-3 py-2 text-right">
      <p className="font-bold text-[10px] text-red-950/60 uppercase">합계</p>
      <p className="font-black text-2xl">{data.totalBaseStats}</p>
    </div>
  ),
});

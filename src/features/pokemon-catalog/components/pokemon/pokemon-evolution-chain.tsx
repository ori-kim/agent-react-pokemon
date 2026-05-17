import type { PokemonDetail } from "../../api/schemas";
import { setPokemonDevToolsName } from "./pokemon-devtools";

type PokemonEvolutionChainProps = {
  chain: PokemonDetail["evolutionChain"];
};

export const PokemonEvolutionChain = setPokemonDevToolsName(function PokemonEvolutionChain({
  chain,
}: PokemonEvolutionChainProps) {
  if (chain.length === 0) {
    return <p className="text-red-950/60 text-sm">진화 정보 없음</p>;
  }

  return (
    <ol className="flex flex-wrap gap-2">
      {chain.map((stage) => (
        <li
          className="rounded border border-red-950/15 bg-white/50 px-2 py-1 font-medium text-red-950 text-xs"
          key={`${stage.stage}-${stage.id}`}
        >
          <span className="text-red-950/50">#{stage.stage}</span> {stage.displayName}
        </li>
      ))}
    </ol>
  );
}, "PokemonCatalog.PokemonEvolutionChain");

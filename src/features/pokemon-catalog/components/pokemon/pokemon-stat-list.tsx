import type { PokemonBaseStats } from "../../api/schemas";
import { setPokemonDevToolsName } from "./pokemon-devtools";

const statRows = [
  ["체력", "hp"],
  ["공격", "attack"],
  ["방어", "defense"],
  ["특공", "specialAttack"],
  ["특방", "specialDefense"],
  ["스피드", "speed"],
] as const satisfies ReadonlyArray<readonly [string, keyof PokemonBaseStats]>;

type PokemonStatListProps = {
  stats: PokemonBaseStats;
};

export const PokemonStatList = setPokemonDevToolsName(function PokemonStatList({
  stats,
}: PokemonStatListProps) {
  return (
    <dl className="grid gap-2">
      {statRows.map(([label, key]) => (
        <div className="grid grid-cols-[56px_1fr_38px] items-center gap-3" key={key}>
          <dt className="font-bold text-[11px] text-red-950/70">{label}</dt>
          <dd className="h-2 overflow-hidden rounded-sm bg-red-950/10">
            <div
              className="h-full rounded-sm bg-[linear-gradient(90deg,#d4362e,#f4c542)]"
              style={{ width: `${Math.min(100, (stats[key] / 160) * 100)}%` }}
            />
          </dd>
          <dd className="text-right font-semibold text-red-950 text-xs">{stats[key]}</dd>
        </div>
      ))}
    </dl>
  );
}, "PokemonCatalog.PokemonStatList");

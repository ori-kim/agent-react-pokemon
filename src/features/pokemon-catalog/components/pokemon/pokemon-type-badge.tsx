import { cn } from "@/shared/shadcn/utils";
import type { PokemonDetail } from "../../api/schemas";
import { setPokemonDevToolsName } from "./pokemon-devtools";

const typeClassNameByName: Record<string, string> = {
  bug: "border-lime-700/30 bg-lime-200 text-lime-950",
  dark: "border-stone-900/30 bg-stone-700 text-white",
  dragon: "border-indigo-700/30 bg-indigo-200 text-indigo-950",
  electric: "border-yellow-600/30 bg-yellow-200 text-yellow-950",
  fairy: "border-pink-600/30 bg-pink-200 text-pink-950",
  fighting: "border-red-800/30 bg-red-200 text-red-950",
  fire: "border-orange-700/30 bg-orange-200 text-orange-950",
  flying: "border-sky-700/30 bg-sky-200 text-sky-950",
  ghost: "border-violet-800/30 bg-violet-200 text-violet-950",
  grass: "border-green-700/30 bg-green-200 text-green-950",
  ground: "border-amber-800/30 bg-amber-200 text-amber-950",
  ice: "border-cyan-700/30 bg-cyan-100 text-cyan-950",
  normal: "border-zinc-600/30 bg-zinc-200 text-zinc-950",
  poison: "border-fuchsia-800/30 bg-fuchsia-200 text-fuchsia-950",
  psychic: "border-rose-700/30 bg-rose-200 text-rose-950",
  rock: "border-yellow-900/30 bg-yellow-800 text-white",
  steel: "border-slate-600/30 bg-slate-200 text-slate-950",
  water: "border-blue-700/30 bg-blue-200 text-blue-950",
};

type PokemonTypeBadgeProps = {
  type: PokemonDetail["types"][number];
};

export const PokemonTypeBadge = setPokemonDevToolsName(function PokemonTypeBadge({
  type,
}: PokemonTypeBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center rounded px-2 font-semibold text-xs uppercase tracking-normal",
        "border shadow-[inset_0_-1px_0_rgb(0_0_0/0.12)]",
        typeClassNameByName[type.name] ?? "border-zinc-600/30 bg-zinc-200 text-zinc-950",
      )}
    >
      {type.displayName}
    </span>
  );
}, "PokemonCatalog.PokemonTypeBadge");

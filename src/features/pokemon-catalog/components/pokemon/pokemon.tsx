import {
  type CompoundFeature,
  createCompoundFeature,
} from "@/shared/composition/utils/compound-feature";
import type { PokemonDetail } from "../../api/schemas";
import { pokemonAbilitiesLeaf } from "./leaves/abilities";
import { pokemonArtworkLeaf } from "./leaves/artwork";
import { pokemonEvolutionLeaf } from "./leaves/evolution";
import { pokemonIdBadgeLeaf } from "./leaves/id-badge";
import { pokemonNameTitleLeaf } from "./leaves/name-title";
import { pokemonStatListLeaf } from "./leaves/stat-list";
import { pokemonTotalStatsLeaf } from "./leaves/total-stats";
import { pokemonTypeListLeaf } from "./leaves/type-list";

const Pokemon = createCompoundFeature<PokemonDetail>("PokemonCatalog.Pokemon")({
  Abilities: pokemonAbilitiesLeaf,
  Artwork: pokemonArtworkLeaf,
  Evolution: pokemonEvolutionLeaf,
  IdBadge: pokemonIdBadgeLeaf,
  NameTitle: pokemonNameTitleLeaf,
  StatList: pokemonStatListLeaf,
  TotalStats: pokemonTotalStatsLeaf,
  TypeList: pokemonTypeListLeaf,
});

export const PokemonDataContext = Pokemon.Context;
export const PokemonFeature = Pokemon.Feature;
export const createPokemonFeatureEntry = Pokemon.createEntry;
export const pokemonCompound = Pokemon.compound;

export type PokemonData = CompoundFeature.Data<typeof Pokemon>;
export type PokemonCompound<TData extends PokemonData> = CompoundFeature.Api<typeof Pokemon, TData>;

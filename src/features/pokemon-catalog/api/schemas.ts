import * as z from "zod";

export const pokemonLevelSchema = z.number().int().min(1).max(100).default(50);

export const pokemonIdOrNameSchema = z.union([
  z.number().int().min(1),
  z
    .string()
    .trim()
    .min(1)
    .transform((value) => value.toLowerCase()),
]);

export const pokemonListInputSchema = z.object({
  limit: z.number().int().min(1).max(50).default(24),
  offset: z.number().int().min(0).default(0),
});

export const pokemonCatalogFilterFormSchema = z.object({
  query: z.string().trim().default(""),
  showBookmarksOnly: z.boolean().default(false),
});

export const pokemonCatalogFilterFormDefaultValues = pokemonCatalogFilterFormSchema.parse({});

export const pokemonSummarySchema = z.object({
  id: z.number().int().min(1),
  name: z.string().min(1),
  displayName: z.string().min(1),
});

export const pokemonListOutputSchema = z.object({
  count: z.number().int().min(0),
  nextOffset: z.number().int().min(0).nullable(),
  previousOffset: z.number().int().min(0).nullable(),
  items: z.array(pokemonSummarySchema),
});

export const pokemonDetailInputSchema = z.object({
  idOrName: pokemonIdOrNameSchema,
});

export const pokemonAbilitySchema = z.object({
  name: z.string().min(1),
  displayName: z.string().min(1),
  isHidden: z.boolean(),
});

export const pokemonTypeSchema = z.object({
  name: z.string().min(1),
  displayName: z.string().min(1),
});

export const pokemonBaseStatsSchema = z.object({
  hp: z.number().int().min(0),
  attack: z.number().int().min(0),
  defense: z.number().int().min(0),
  specialAttack: z.number().int().min(0),
  specialDefense: z.number().int().min(0),
  speed: z.number().int().min(0),
});

export const pokemonArtworkSchema = z.object({
  frontDefault: z.string().url().nullable(),
  official: z.string().url().nullable(),
});

export const pokemonEvolutionStageSchema = pokemonSummarySchema.extend({
  stage: z.number().int().min(1),
});

export const pokemonDetailOutputSchema = pokemonSummarySchema.extend({
  baseExperience: z.number().int().min(0).nullable(),
  height: z.number().int().min(0),
  weight: z.number().int().min(0),
  types: z.array(pokemonTypeSchema),
  abilities: z.array(pokemonAbilitySchema),
  baseStats: pokemonBaseStatsSchema,
  totalBaseStats: z.number().int().min(0),
  artwork: pokemonArtworkSchema,
  evolutionChain: z.array(pokemonEvolutionStageSchema),
});

export const pokemonDeckSlotInputSchema = z.object({
  pokemonId: z.number().int().min(1),
  level: pokemonLevelSchema,
});

export const pokemonDeckRankingInputSchema = z.object({
  deck: z.array(pokemonDeckSlotInputSchema).min(1).max(3),
});

export const pokemonDeckRankingItemSchema = z.object({
  rank: z.number().int().min(1),
  pokemon: pokemonSummarySchema,
  level: pokemonLevelSchema,
  baseStats: pokemonBaseStatsSchema,
  adjustedStats: pokemonBaseStatsSchema,
  powerScore: z.number().int().min(0),
});

export const pokemonDeckRankingOutputSchema = z.object({
  deckPower: z.number().int().min(0),
  items: z.array(pokemonDeckRankingItemSchema),
});

export type PokemonLevel = z.output<typeof pokemonLevelSchema>;
export type PokemonIdOrName = z.output<typeof pokemonIdOrNameSchema>;
export type PokemonListInput = z.input<typeof pokemonListInputSchema>;
export type PokemonCatalogFilterForm = z.output<typeof pokemonCatalogFilterFormSchema>;
export type PokemonList = z.output<typeof pokemonListOutputSchema>;
export type PokemonSummary = z.output<typeof pokemonSummarySchema>;
export type PokemonDetailInput = z.input<typeof pokemonDetailInputSchema>;
export type PokemonDetail = z.output<typeof pokemonDetailOutputSchema>;
export type PokemonBaseStats = z.output<typeof pokemonBaseStatsSchema>;
export type PokemonDeckRankingInput = z.input<typeof pokemonDeckRankingInputSchema>;
export type PokemonDeckRanking = z.output<typeof pokemonDeckRankingOutputSchema>;

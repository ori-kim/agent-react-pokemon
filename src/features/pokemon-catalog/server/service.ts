import {
  type PokemonBaseStats,
  type PokemonDeckRanking,
  type PokemonDeckRankingInput,
  type PokemonDetail,
  type PokemonDetailInput,
  type PokemonList,
  type PokemonListInput,
  type PokemonSummary,
  pokemonDeckRankingInputSchema,
  pokemonDeckRankingOutputSchema,
  pokemonDetailInputSchema,
  pokemonDetailOutputSchema,
  pokemonListInputSchema,
  pokemonListOutputSchema,
} from "../api/schemas";

type PokeApiNamedResource = {
  name: string;
  url: string;
};

export type PokeApiListResponse = {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokeApiNamedResource[];
};

export type PokeApiPokemonResponse = {
  id: number;
  name: string;
  base_experience: number | null;
  height: number;
  weight: number;
  types: Array<{
    slot: number;
    type: Pick<PokeApiNamedResource, "name">;
  }>;
  abilities: Array<{
    is_hidden: boolean;
    ability: Pick<PokeApiNamedResource, "name">;
  }>;
  stats: Array<{
    base_stat: number;
    stat: Pick<PokeApiNamedResource, "name">;
  }>;
  sprites: {
    front_default: string | null;
    other?: {
      "official-artwork"?: {
        front_default: string | null;
      };
    };
  };
  species: PokeApiNamedResource;
};

export type PokeApiSpeciesResponse = {
  id: number;
  name: string;
  evolution_chain: {
    url: string;
  };
};

export type PokeApiEvolutionNode = {
  species: PokeApiNamedResource;
  evolves_to: PokeApiEvolutionNode[];
};

export type PokeApiEvolutionChainResponse = {
  id: number;
  chain: PokeApiEvolutionNode;
};

export type PokemonApiPort = {
  listPokemon(input: { limit: number; offset: number }): Promise<PokeApiListResponse>;
  getPokemon(idOrName: string | number): Promise<PokeApiPokemonResponse>;
  getPokemonSpecies(idOrName: string | number): Promise<PokeApiSpeciesResponse>;
  getEvolutionChain(url: string): Promise<PokeApiEvolutionChainResponse>;
};

export type PokemonCatalogService = {
  listPokemon(input: PokemonListInput): Promise<PokemonList>;
  getPokemonDetail(input: PokemonDetailInput): Promise<PokemonDetail>;
  rankPokemonDeck(input: PokemonDeckRankingInput): Promise<PokemonDeckRanking>;
};

type PokemonCatalogServiceOptions = {
  pokemonApi: PokemonApiPort;
};

const statKeyByApiName: Record<string, keyof PokemonBaseStats> = {
  hp: "hp",
  attack: "attack",
  defense: "defense",
  "special-attack": "specialAttack",
  "special-defense": "specialDefense",
  speed: "speed",
};

const createEmptyBaseStats = (): PokemonBaseStats => ({
  hp: 0,
  attack: 0,
  defense: 0,
  specialAttack: 0,
  specialDefense: 0,
  speed: 0,
});

export const createPokemonCatalogService = ({
  pokemonApi,
}: PokemonCatalogServiceOptions): PokemonCatalogService => {
  const normalizePokemonSummary = (resource: PokeApiNamedResource): PokemonSummary => ({
    id: parseResourceId(resource.url),
    name: resource.name,
    displayName: toDisplayName(resource.name),
  });

  const normalizePokemonBattleProfile = (pokemon: PokeApiPokemonResponse) => {
    const baseStats = normalizeBaseStats(pokemon.stats);

    return {
      pokemon: {
        id: pokemon.id,
        name: pokemon.name,
        displayName: toDisplayName(pokemon.name),
      },
      baseStats,
      totalBaseStats: sumBaseStats(baseStats),
    };
  };

  return {
    async listPokemon(input) {
      const parsedInput = pokemonListInputSchema.parse(input);
      const response = await pokemonApi.listPokemon(parsedInput);

      return pokemonListOutputSchema.parse({
        count: response.count,
        nextOffset: parseOffset(response.next),
        previousOffset: parseOffset(response.previous),
        items: response.results.map(normalizePokemonSummary),
      });
    },

    async getPokemonDetail(input) {
      const { idOrName } = pokemonDetailInputSchema.parse(input);
      const pokemon = await pokemonApi.getPokemon(idOrName);
      const species = await pokemonApi.getPokemonSpecies(pokemon.species.name);
      const evolutionChain = await pokemonApi.getEvolutionChain(species.evolution_chain.url);
      const battleProfile = normalizePokemonBattleProfile(pokemon);

      return pokemonDetailOutputSchema.parse({
        ...battleProfile.pokemon,
        baseExperience: pokemon.base_experience,
        height: pokemon.height,
        weight: pokemon.weight,
        types: [...pokemon.types]
          .sort((left, right) => left.slot - right.slot)
          .map(({ type }) => type.name),
        abilities: pokemon.abilities.map(({ ability, is_hidden }) => ({
          name: ability.name,
          displayName: toDisplayName(ability.name),
          isHidden: is_hidden,
        })),
        baseStats: battleProfile.baseStats,
        totalBaseStats: battleProfile.totalBaseStats,
        artwork: {
          frontDefault: pokemon.sprites.front_default,
          official: pokemon.sprites.other?.["official-artwork"]?.front_default ?? null,
        },
        evolutionChain: flattenEvolutionChain(evolutionChain.chain),
      });
    },

    async rankPokemonDeck(input) {
      const { deck } = pokemonDeckRankingInputSchema.parse(input);
      const rankedItems = await Promise.all(
        deck.map(async ({ pokemonId, level }) => {
          const pokemon = await pokemonApi.getPokemon(pokemonId);
          const battleProfile = normalizePokemonBattleProfile(pokemon);
          const adjustedStats = adjustStatsForLevel(battleProfile.baseStats, level);

          return {
            rank: 0,
            pokemon: battleProfile.pokemon,
            level,
            baseStats: battleProfile.baseStats,
            adjustedStats,
            powerScore: sumBaseStats(adjustedStats),
          };
        }),
      );
      const items = [...rankedItems]
        .sort((left, right) => {
          const scoreSort = right.powerScore - left.powerScore;

          if (scoreSort !== 0) {
            return scoreSort;
          }

          return left.pokemon.id - right.pokemon.id;
        })
        .map((item, index) => ({
          ...item,
          rank: index + 1,
        }));

      return pokemonDeckRankingOutputSchema.parse({
        deckPower: items.reduce((sum, item) => sum + item.powerScore, 0),
        items,
      });
    },
  };
};

const normalizeBaseStats = (stats: PokeApiPokemonResponse["stats"]): PokemonBaseStats => {
  const baseStats = createEmptyBaseStats();

  for (const stat of stats) {
    const key = statKeyByApiName[stat.stat.name];

    if (key === undefined) {
      continue;
    }

    baseStats[key] = stat.base_stat;
  }

  return baseStats;
};

const adjustStatsForLevel = (baseStats: PokemonBaseStats, level: number): PokemonBaseStats => {
  const multiplier = 0.5 + level / 100;

  return {
    hp: Math.round(baseStats.hp * multiplier),
    attack: Math.round(baseStats.attack * multiplier),
    defense: Math.round(baseStats.defense * multiplier),
    specialAttack: Math.round(baseStats.specialAttack * multiplier),
    specialDefense: Math.round(baseStats.specialDefense * multiplier),
    speed: Math.round(baseStats.speed * multiplier),
  };
};

const sumBaseStats = (baseStats: PokemonBaseStats): number =>
  baseStats.hp +
  baseStats.attack +
  baseStats.defense +
  baseStats.specialAttack +
  baseStats.specialDefense +
  baseStats.speed;

const parseResourceId = (url: string): number => {
  const pathname = new URL(url).pathname;
  const id = Number(pathname.split("/").filter(Boolean).at(-1));

  if (!Number.isInteger(id) || id < 1) {
    throw new Error(`Invalid PokeAPI resource URL: ${url}`);
  }

  return id;
};

const parseOffset = (url: string | null): number | null => {
  if (url === null) {
    return null;
  }

  const offset = Number(new URL(url).searchParams.get("offset"));

  if (!Number.isInteger(offset) || offset < 0) {
    return null;
  }

  return offset;
};

const flattenEvolutionChain = (
  node: PokeApiEvolutionNode,
  stage = 1,
): Array<PokemonSummary & { stage: number }> => [
  {
    ...normalizeEvolutionSummary(node.species),
    stage,
  },
  ...node.evolves_to.flatMap((childNode) => flattenEvolutionChain(childNode, stage + 1)),
];

const normalizeEvolutionSummary = (resource: PokeApiNamedResource): PokemonSummary => ({
  id: parseResourceId(resource.url),
  name: resource.name,
  displayName: toDisplayName(resource.name),
});

const toDisplayName = (name: string): string =>
  name
    .split("-")
    .filter(Boolean)
    .map((part) => `${part.charAt(0).toUpperCase()}${part.slice(1)}`)
    .join(" ");

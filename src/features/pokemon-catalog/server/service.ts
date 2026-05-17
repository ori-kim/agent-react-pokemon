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

type PokeApiLocalizedName = {
  name: string;
  language: Pick<PokeApiNamedResource, "name">;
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
  names: PokeApiLocalizedName[];
  evolution_chain: {
    url: string;
  };
};

export type PokeApiTypeResponse = {
  id: number;
  name: string;
  names: PokeApiLocalizedName[];
};

export type PokeApiAbilityResponse = {
  id: number;
  name: string;
  names: PokeApiLocalizedName[];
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
  getPokemonType(name: string): Promise<PokeApiTypeResponse>;
  getPokemonAbility(name: string): Promise<PokeApiAbilityResponse>;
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
  const speciesCache = new Map<string | number, Promise<PokeApiSpeciesResponse>>();
  const typeCache = new Map<string, Promise<PokeApiTypeResponse>>();
  const abilityCache = new Map<string, Promise<PokeApiAbilityResponse>>();
  let localizedSearchResources: Promise<PokeApiNamedResource[]> | undefined;

  const getSpecies = (idOrName: string | number) => {
    const key = idOrName;
    const cachedSpecies = speciesCache.get(key);

    if (cachedSpecies) {
      return cachedSpecies;
    }

    const species = pokemonApi.getPokemonSpecies(idOrName);
    speciesCache.set(key, species);
    return species;
  };

  const getType = (name: string) => {
    const cachedType = typeCache.get(name);

    if (cachedType) {
      return cachedType;
    }

    const type = pokemonApi.getPokemonType(name);
    typeCache.set(name, type);
    return type;
  };

  const getAbility = (name: string) => {
    const cachedAbility = abilityCache.get(name);

    if (cachedAbility) {
      return cachedAbility;
    }

    const ability = pokemonApi.getPokemonAbility(name);
    abilityCache.set(name, ability);
    return ability;
  };

  const normalizePokemonSummary = async (
    resource: PokeApiNamedResource,
  ): Promise<PokemonSummary> => {
    const species = await getSpecies(resource.name);

    return {
      id: parseResourceId(resource.url),
      name: resource.name,
      displayName: localizeName(resource.name, species.names),
    };
  };

  const normalizePokemonBattleProfile = async (pokemon: PokeApiPokemonResponse) => {
    const species = await getSpecies(pokemon.species.name);
    const baseStats = normalizeBaseStats(pokemon.stats);

    return {
      pokemon: {
        id: pokemon.id,
        name: pokemon.name,
        displayName: localizeName(pokemon.name, species.names),
      },
      baseStats,
      totalBaseStats: sumBaseStats(baseStats),
    };
  };

  const getLocalizedSearchResources = async () => {
    if (!localizedSearchResources) {
      localizedSearchResources = pokemonApi
        .listPokemon({
          limit: 50,
          offset: 0,
        })
        .then((response) => response.results);
    }

    return localizedSearchResources;
  };

  const resolveDetailLookup = async (idOrName: string | number): Promise<string | number> => {
    if (typeof idOrName !== "string" || !hasKoreanText(idOrName)) {
      return idOrName;
    }

    const normalizedQuery = normalizeLookupText(idOrName);
    const resources = await getLocalizedSearchResources();

    for (const resource of resources) {
      const pokemon = await normalizePokemonSummary(resource);
      const isMatch =
        normalizeLookupText(pokemon.displayName) === normalizedQuery ||
        normalizeLookupText(pokemon.name) === normalizedQuery ||
        String(pokemon.id) === normalizedQuery;

      if (isMatch) {
        return pokemon.name;
      }
    }

    return idOrName;
  };

  return {
    async listPokemon(input) {
      const parsedInput = pokemonListInputSchema.parse(input);
      const response = await pokemonApi.listPokemon(parsedInput);

      return pokemonListOutputSchema.parse({
        count: response.count,
        nextOffset: parseOffset(response.next),
        previousOffset: parseOffset(response.previous),
        items: await Promise.all(response.results.map(normalizePokemonSummary)),
      });
    },

    async getPokemonDetail(input) {
      const { idOrName } = pokemonDetailInputSchema.parse(input);
      const pokemon = await pokemonApi.getPokemon(await resolveDetailLookup(idOrName));
      const species = await getSpecies(pokemon.species.name);
      const evolutionChain = await pokemonApi.getEvolutionChain(species.evolution_chain.url);
      const battleProfile = await normalizePokemonBattleProfile(pokemon);
      const types = await Promise.all(
        [...pokemon.types]
          .sort((left, right) => left.slot - right.slot)
          .map(async ({ type }) => {
            const localizedType = await getType(type.name);

            return {
              name: type.name,
              displayName: localizeName(type.name, localizedType.names),
            };
          }),
      );
      const abilities = await Promise.all(
        pokemon.abilities.map(async ({ ability, is_hidden }) => {
          const localizedAbility = await getAbility(ability.name);

          return {
            name: ability.name,
            displayName: localizeName(ability.name, localizedAbility.names),
            isHidden: is_hidden,
          };
        }),
      );

      return pokemonDetailOutputSchema.parse({
        ...battleProfile.pokemon,
        baseExperience: pokemon.base_experience,
        height: pokemon.height,
        weight: pokemon.weight,
        types,
        abilities,
        baseStats: battleProfile.baseStats,
        totalBaseStats: battleProfile.totalBaseStats,
        artwork: {
          frontDefault: pokemon.sprites.front_default,
          official: pokemon.sprites.other?.["official-artwork"]?.front_default ?? null,
        },
        evolutionChain: await flattenEvolutionChain(evolutionChain.chain, getSpecies),
      });
    },

    async rankPokemonDeck(input) {
      const { deck } = pokemonDeckRankingInputSchema.parse(input);
      const rankedItems = await Promise.all(
        deck.map(async ({ pokemonId, level }) => {
          const pokemon = await pokemonApi.getPokemon(pokemonId);
          const battleProfile = await normalizePokemonBattleProfile(pokemon);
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
  getSpecies: (idOrName: string | number) => Promise<PokeApiSpeciesResponse>,
  stage = 1,
): Promise<Array<PokemonSummary & { stage: number }>> =>
  Promise.all(
    node.evolves_to.map((childNode) => flattenEvolutionChain(childNode, getSpecies, stage + 1)),
  )
    .then((childStages) => childStages.flat())
    .then(async (childStages) => [
      {
        ...(await normalizeEvolutionSummary(node.species, getSpecies)),
        stage,
      },
      ...childStages,
    ]);

const normalizeEvolutionSummary = async (
  resource: PokeApiNamedResource,
  getSpecies: (idOrName: string | number) => Promise<PokeApiSpeciesResponse>,
): Promise<PokemonSummary> => {
  const species = await getSpecies(resource.name);

  return {
    id: parseResourceId(resource.url),
    name: resource.name,
    displayName: localizeName(resource.name, species.names),
  };
};

const localizeName = (fallbackName: string, names: PokeApiLocalizedName[]): string =>
  names.find((name) => name.language.name === "ko")?.name ??
  names.find((name) => name.language.name === "en")?.name ??
  toDisplayName(fallbackName);

const hasKoreanText = (value: string): boolean => /[ㄱ-ㅎㅏ-ㅣ가-힣]/.test(value);

const normalizeLookupText = (value: string): string => value.trim().toLowerCase();

const toDisplayName = (name: string): string =>
  name
    .split("-")
    .filter(Boolean)
    .map((part) => `${part.charAt(0).toUpperCase()}${part.slice(1)}`)
    .join(" ");

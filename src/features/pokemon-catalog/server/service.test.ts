import { describe, expect, it } from "vitest";
import { createPokemonCatalogService, type PokemonApiPort } from "./service";

const createListResponse = () => ({
  count: 1302,
  next: "https://pokeapi.co/api/v2/pokemon-species?offset=36&limit=12",
  previous: "https://pokeapi.co/api/v2/pokemon-species?offset=12&limit=12",
  results: [
    {
      name: "mr-mime",
      url: "https://pokeapi.co/api/v2/pokemon-species/122/",
    },
    {
      name: "pikachu",
      url: "https://pokeapi.co/api/v2/pokemon-species/25/",
    },
  ],
});

const createPokemonResponse = (id: number, name: string, stats: Record<string, number>) => ({
  id,
  name,
  base_experience: 112,
  height: 4,
  weight: 60,
  types: [
    {
      slot: 1,
      type: { name: id === 25 ? "electric" : "grass" },
    },
  ],
  abilities: [
    {
      is_hidden: false,
      ability: { name: "static" },
    },
    {
      is_hidden: true,
      ability: { name: "lightning-rod" },
    },
  ],
  stats: Object.entries(stats).map(([statName, base_stat]) => ({
    base_stat,
    stat: { name: statName },
  })),
  sprites: {
    front_default: `https://img.example/${name}.png`,
    other: {
      "official-artwork": {
        front_default: `https://img.example/${name}-official.png`,
      },
    },
  },
  species: {
    name,
    url: `https://pokeapi.co/api/v2/pokemon-species/${id}/`,
  },
});

const localizedNamesByResourceName: Record<string, string> = {
  charmander: "파이리",
  "lightning-rod": "피뢰침",
  "mr-mime": "마임맨",
  pichu: "피츄",
  pikachu: "피카츄",
  raichu: "라이츄",
  ivysaur: "이상해풀",
  grass: "풀",
  electric: "전기",
  static: "정전기",
};

const createLocalizedNames = (name: string) => [
  {
    language: { name: "ko" },
    name: localizedNamesByResourceName[name] ?? name,
  },
  {
    language: { name: "en" },
    name,
  },
];

const createSpeciesResponse = (id: number, name: string) => ({
  id,
  name,
  names: createLocalizedNames(name),
  evolution_chain: {
    url: "https://pokeapi.co/api/v2/evolution-chain/10/",
  },
});

const createNamedResourceResponse = (name: string) => ({
  id: 1,
  name,
  names: createLocalizedNames(name),
});

const evolutionChainResponse = {
  id: 10,
  chain: {
    species: {
      name: "pichu",
      url: "https://pokeapi.co/api/v2/pokemon-species/172/",
    },
    evolves_to: [
      {
        species: {
          name: "pikachu",
          url: "https://pokeapi.co/api/v2/pokemon-species/25/",
        },
        evolves_to: [
          {
            species: {
              name: "raichu",
              url: "https://pokeapi.co/api/v2/pokemon-species/26/",
            },
            evolves_to: [],
          },
        ],
      },
    ],
  },
};

const pikachuStats = {
  hp: 35,
  attack: 55,
  defense: 40,
  "special-attack": 50,
  "special-defense": 50,
  speed: 90,
};

const ivysaurStats = {
  hp: 60,
  attack: 62,
  defense: 63,
  "special-attack": 80,
  "special-defense": 80,
  speed: 60,
};

const createApi = (): PokemonApiPort => ({
  listPokemon: async () => createListResponse(),
  getPokemon: async (idOrName) => {
    if (idOrName === 2 || idOrName === "ivysaur") {
      return createPokemonResponse(2, "ivysaur", ivysaurStats);
    }

    return createPokemonResponse(25, "pikachu", pikachuStats);
  },
  getPokemonSpecies: async (idOrName) => {
    if (idOrName === 2 || idOrName === "ivysaur") {
      return createSpeciesResponse(2, "ivysaur");
    }
    if (idOrName === "mr-mime") {
      return createSpeciesResponse(122, "mr-mime");
    }
    if (idOrName === "pichu") {
      return createSpeciesResponse(172, "pichu");
    }
    if (idOrName === "raichu") {
      return createSpeciesResponse(26, "raichu");
    }

    return createSpeciesResponse(25, "pikachu");
  },
  getPokemonType: async (name) => createNamedResourceResponse(name),
  getPokemonAbility: async (name) => createNamedResourceResponse(name),
  getEvolutionChain: async () => evolutionChainResponse,
});

describe("pokemon catalog service", () => {
  it("normalizes list results into app Pokemon summaries", async () => {
    const service = createPokemonCatalogService({ pokemonApi: createApi() });

    await expect(service.listPokemon({ limit: 12, offset: 24 })).resolves.toEqual({
      count: 1302,
      nextOffset: 36,
      previousOffset: 12,
      items: [
        {
          id: 122,
          name: "mr-mime",
          displayName: "마임맨",
        },
        {
          id: 25,
          name: "pikachu",
          displayName: "피카츄",
        },
      ],
    });
  });

  it("normalizes detail, stats, artwork, abilities, and evolution chain", async () => {
    const service = createPokemonCatalogService({ pokemonApi: createApi() });

    await expect(service.getPokemonDetail({ idOrName: "pikachu" })).resolves.toEqual({
      id: 25,
      name: "pikachu",
      displayName: "피카츄",
      baseExperience: 112,
      height: 4,
      weight: 60,
      types: [
        {
          name: "electric",
          displayName: "전기",
        },
      ],
      abilities: [
        {
          name: "static",
          displayName: "정전기",
          isHidden: false,
        },
        {
          name: "lightning-rod",
          displayName: "피뢰침",
          isHidden: true,
        },
      ],
      baseStats: {
        hp: 35,
        attack: 55,
        defense: 40,
        specialAttack: 50,
        specialDefense: 50,
        speed: 90,
      },
      totalBaseStats: 320,
      artwork: {
        frontDefault: "https://img.example/pikachu.png",
        official: "https://img.example/pikachu-official.png",
      },
      evolutionChain: [
        {
          id: 172,
          name: "pichu",
          displayName: "피츄",
          stage: 1,
        },
        {
          id: 25,
          name: "pikachu",
          displayName: "피카츄",
          stage: 2,
        },
        {
          id: 26,
          name: "raichu",
          displayName: "라이츄",
          stage: 3,
        },
      ],
    });
  });

  it("resolves Korean display name queries before loading detail", async () => {
    const detailLookups: Array<string | number> = [];
    const api = createApi();
    const service = createPokemonCatalogService({
      pokemonApi: {
        ...api,
        listPokemon: async () => ({
          count: 1,
          next: null,
          previous: null,
          results: [
            {
              name: "charmander",
              url: "https://pokeapi.co/api/v2/pokemon-species/4/",
            },
          ],
        }),
        getPokemon: async (idOrName) => {
          detailLookups.push(idOrName);

          return createPokemonResponse(4, "charmander", ivysaurStats);
        },
        getPokemonSpecies: async (idOrName) => {
          if (idOrName === 4 || idOrName === "charmander") {
            return createSpeciesResponse(4, "charmander");
          }

          return api.getPokemonSpecies(idOrName);
        },
      },
    });

    await expect(service.getPokemonDetail({ idOrName: "파이리" })).resolves.toMatchObject({
      id: 4,
      displayName: "파이리",
      name: "charmander",
    });
    expect(detailLookups).toEqual(["charmander"]);
  });

  it("ranks a deck with backend level-adjusted stat scoring", async () => {
    const service = createPokemonCatalogService({ pokemonApi: createApi() });

    await expect(
      service.rankPokemonDeck({
        deck: [
          { pokemonId: 2, level: 50 },
          { pokemonId: 25, level: 100 },
        ],
      }),
    ).resolves.toMatchObject({
      deckPower: 886,
      items: [
        {
          rank: 1,
          pokemon: {
            id: 25,
            displayName: "피카츄",
          },
          level: 100,
          powerScore: 481,
          adjustedStats: {
            hp: 53,
            attack: 83,
            defense: 60,
            specialAttack: 75,
            specialDefense: 75,
            speed: 135,
          },
        },
        {
          rank: 2,
          pokemon: {
            id: 2,
            displayName: "이상해풀",
          },
          level: 50,
          powerScore: 405,
        },
      ],
    });
  });

  it("rejects decks larger than the three-slot MVP limit", async () => {
    const service = createPokemonCatalogService({ pokemonApi: createApi() });

    await expect(
      service.rankPokemonDeck({
        deck: [
          { pokemonId: 1, level: 50 },
          { pokemonId: 2, level: 50 },
          { pokemonId: 3, level: 50 },
          { pokemonId: 4, level: 50 },
        ],
      }),
    ).rejects.toThrow();
  });
});

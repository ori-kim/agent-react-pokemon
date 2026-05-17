import { describe, expect, it } from "bun:test";
import { createPokemonCatalogService, type PokemonApiPort } from "./service";

const createListResponse = () => ({
  count: 1302,
  next: "https://pokeapi.co/api/v2/pokemon?offset=36&limit=12",
  previous: "https://pokeapi.co/api/v2/pokemon?offset=12&limit=12",
  results: [
    {
      name: "mr-mime",
      url: "https://pokeapi.co/api/v2/pokemon/122/",
    },
    {
      name: "pikachu",
      url: "https://pokeapi.co/api/v2/pokemon/25/",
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

const createSpeciesResponse = (id: number, name: string) => ({
  id,
  name,
  evolution_chain: {
    url: "https://pokeapi.co/api/v2/evolution-chain/10/",
  },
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

    return createSpeciesResponse(25, "pikachu");
  },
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
          displayName: "Mr Mime",
        },
        {
          id: 25,
          name: "pikachu",
          displayName: "Pikachu",
        },
      ],
    });
  });

  it("normalizes detail, stats, artwork, abilities, and evolution chain", async () => {
    const service = createPokemonCatalogService({ pokemonApi: createApi() });

    await expect(service.getPokemonDetail({ idOrName: "pikachu" })).resolves.toEqual({
      id: 25,
      name: "pikachu",
      displayName: "Pikachu",
      baseExperience: 112,
      height: 4,
      weight: 60,
      types: ["electric"],
      abilities: [
        {
          name: "static",
          displayName: "Static",
          isHidden: false,
        },
        {
          name: "lightning-rod",
          displayName: "Lightning Rod",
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
          displayName: "Pichu",
          stage: 1,
        },
        {
          id: 25,
          name: "pikachu",
          displayName: "Pikachu",
          stage: 2,
        },
        {
          id: 26,
          name: "raichu",
          displayName: "Raichu",
          stage: 3,
        },
      ],
    });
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
            displayName: "Pikachu",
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
            displayName: "Ivysaur",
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

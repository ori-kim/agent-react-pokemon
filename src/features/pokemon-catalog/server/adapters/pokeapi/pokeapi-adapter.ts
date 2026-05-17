import type {
  PokeApiAbilityResponse,
  PokeApiEvolutionChainResponse,
  PokeApiListResponse,
  PokeApiPokemonResponse,
  PokeApiSpeciesResponse,
  PokeApiTypeResponse,
  PokemonApiPort,
} from "../../service";

type PokeApiAdapterOptions = {
  baseUrl?: string;
  fetcher?: typeof fetch;
};

const defaultBaseUrl = "https://pokeapi.co/api/v2";

export const createPokeApiAdapter = ({
  baseUrl = defaultBaseUrl,
  fetcher = fetch,
}: PokeApiAdapterOptions = {}): PokemonApiPort => {
  const normalizedBaseUrl = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
  const createUrl = (pathOrUrl: string): URL => {
    if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
      return new URL(pathOrUrl);
    }

    return new URL(pathOrUrl.replace(/^\/+/, ""), normalizedBaseUrl);
  };
  const readJson = async <T>(pathOrUrl: string): Promise<T> => {
    const url = createUrl(pathOrUrl);
    const response = await fetcher(url, {
      headers: {
        accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`PokeAPI request failed: ${response.status} ${url.href}`);
    }

    return (await response.json()) as T;
  };

  return {
    listPokemon: ({ limit, offset }) =>
      readJson<PokeApiListResponse>(`/pokemon-species?limit=${limit}&offset=${offset}`),
    getPokemon: (idOrName) =>
      readJson<PokeApiPokemonResponse>(`/pokemon/${encodeURIComponent(String(idOrName))}`),
    getPokemonSpecies: (idOrName) =>
      readJson<PokeApiSpeciesResponse>(`/pokemon-species/${encodeURIComponent(String(idOrName))}`),
    getPokemonType: (name) =>
      readJson<PokeApiTypeResponse>(`/type/${encodeURIComponent(String(name))}`),
    getPokemonAbility: (name) =>
      readJson<PokeApiAbilityResponse>(`/ability/${encodeURIComponent(String(name))}`),
    getEvolutionChain: (url) => readJson<PokeApiEvolutionChainResponse>(url),
  };
};

import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { type FormEvent, useState } from "react";
import {
  PokemonEvolutionChain,
  type PokemonIdOrName,
  PokemonStatList,
  PokemonTypeBadge,
  pokemonCatalogQueryOptions,
} from "@/features/pokemon-catalog";
import { Button } from "@/shared/shadcn/component/button";
import { Input } from "@/shared/shadcn/component/input";

const listInput = {
  limit: 24,
  offset: 0,
} as const;
const listSkeletonRows = [
  "pokemon-list-skeleton-1",
  "pokemon-list-skeleton-2",
  "pokemon-list-skeleton-3",
  "pokemon-list-skeleton-4",
  "pokemon-list-skeleton-5",
  "pokemon-list-skeleton-6",
  "pokemon-list-skeleton-7",
  "pokemon-list-skeleton-8",
] as const;

export function PokemonDexBrowserPanel() {
  const [searchText, setSearchText] = useState("bulbasaur");
  const [selectedPokemon, setSelectedPokemon] = useState<PokemonIdOrName>("bulbasaur");
  const listQuery = useQuery(pokemonCatalogQueryOptions.list(listInput));
  const detailQuery = useQuery(pokemonCatalogQueryOptions.detail({ idOrName: selectedPokemon }));

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextPokemon = searchText.trim().toLowerCase();

    if (nextPokemon.length > 0) {
      setSelectedPokemon(nextPokemon);
    }
  };

  const detail = detailQuery.data;

  return (
    <section className="min-h-[680px] overflow-hidden rounded-md border border-red-950/15 bg-[#f6e7bd] text-red-950 shadow-[0_10px_0_#2f2118]">
      <div className="border-red-950/20 border-b bg-[#c9322b] px-5 py-4 text-white">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-bold text-yellow-200 text-xs uppercase tracking-normal">
              Pokemon Dex
            </p>
            <h1 className="font-black text-3xl">Pokedex</h1>
          </div>
          <form className="flex w-full gap-2 md:max-w-sm" onSubmit={submitSearch}>
            <label className="sr-only" htmlFor="pokemon-search">
              포켓몬 검색
            </label>
            <Input
              className="border-red-950/30 bg-white text-red-950 placeholder:text-red-950/40"
              id="pokemon-search"
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="pikachu"
              value={searchText}
            />
            <Button
              aria-label="포켓몬 검색"
              className="bg-yellow-300 text-red-950 hover:bg-yellow-200"
              size="icon"
              type="submit"
            >
              <Search />
            </Button>
          </form>
        </div>
      </div>

      <div className="grid gap-0 md:grid-cols-[280px_1fr]">
        <aside className="border-red-950/15 border-b bg-[#efe0b3] md:border-r md:border-b-0">
          <div className="border-red-950/15 border-b px-4 py-3">
            <h2 className="font-bold text-sm">Pokemon List</h2>
          </div>
          <div className="max-h-[520px] overflow-y-auto p-3">
            {listQuery.isPending ? <PokemonListSkeleton /> : null}
            {listQuery.isError ? (
              <p className="rounded border border-red-950/15 bg-white/60 p-3 text-sm">
                목록을 불러오지 못했습니다.
              </p>
            ) : null}
            {listQuery.data ? (
              <div className="grid gap-2">
                {listQuery.data.items.map((pokemon) => (
                  <button
                    className="grid grid-cols-[48px_1fr] items-center rounded border border-red-950/15 bg-white/60 px-3 py-2 text-left transition hover:bg-yellow-100 focus-visible:outline-2 focus-visible:outline-red-700"
                    key={pokemon.id}
                    onClick={() => {
                      setSearchText(pokemon.name);
                      setSelectedPokemon(pokemon.name);
                    }}
                    type="button"
                  >
                    <span className="font-bold text-red-950/50 text-xs">
                      #{String(pokemon.id).padStart(3, "0")}
                    </span>
                    <span className="font-semibold text-sm">{pokemon.displayName}</span>
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </aside>

        <div className="min-h-[560px] bg-[#f9edc8] p-5">
          {detailQuery.isPending ? <PokemonDetailSkeleton /> : null}
          {detailQuery.isError ? (
            <div className="rounded-md border border-red-950/15 bg-white/60 p-5">
              <h2 className="font-bold text-lg">검색 결과 없음</h2>
              <p className="mt-1 text-red-950/70 text-sm">다른 이름이나 ID를 입력해 주세요.</p>
            </div>
          ) : null}
          {detail ? (
            <article className="grid gap-5 lg:grid-cols-[280px_1fr]">
              <div className="rounded-md border border-red-950/15 bg-white/50 p-4">
                <div className="aspect-square rounded-md border border-red-950/10 bg-[#d9ecf2] p-4">
                  {detail.artwork.official ? (
                    <img
                      alt={`${detail.displayName} official artwork`}
                      className="size-full object-contain drop-shadow-[0_10px_0_rgb(47_33_24/0.18)]"
                      src={detail.artwork.official}
                    />
                  ) : null}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {detail.types.map((type) => (
                    <PokemonTypeBadge key={type} type={type} />
                  ))}
                </div>
              </div>

              <div className="grid gap-4">
                <div className="rounded-md border border-red-950/15 bg-white/55 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-bold text-red-950/50 text-sm">
                        #{String(detail.id).padStart(3, "0")}
                      </p>
                      <h2 className="font-black text-4xl">{detail.displayName}</h2>
                    </div>
                    <div className="rounded border border-red-950/15 bg-yellow-200 px-3 py-2 text-right">
                      <p className="font-bold text-[10px] text-red-950/60 uppercase">Total</p>
                      <p className="font-black text-2xl">{detail.totalBaseStats}</p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                  <section className="rounded-md border border-red-950/15 bg-white/55 p-4">
                    <h3 className="mb-3 font-bold">Base Stats</h3>
                    <PokemonStatList stats={detail.baseStats} />
                  </section>
                  <section className="rounded-md border border-red-950/15 bg-white/55 p-4">
                    <h3 className="mb-3 font-bold">Abilities</h3>
                    <ul className="grid gap-2">
                      {detail.abilities.map((ability) => (
                        <li
                          className="rounded border border-red-950/10 bg-[#f6e7bd] px-3 py-2 text-sm"
                          key={ability.name}
                        >
                          <span className="font-semibold">{ability.displayName}</span>
                          {ability.isHidden ? (
                            <span className="ml-2 text-red-950/50 text-xs">Hidden</span>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>

                <section className="rounded-md border border-red-950/15 bg-white/55 p-4">
                  <h3 className="mb-3 font-bold">Evolution</h3>
                  <PokemonEvolutionChain chain={detail.evolutionChain} />
                </section>
              </div>
            </article>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function PokemonListSkeleton() {
  return (
    <div className="grid gap-2">
      {listSkeletonRows.map((row) => (
        <div className="h-10 rounded border border-red-950/10 bg-white/40" key={row} />
      ))}
    </div>
  );
}

function PokemonDetailSkeleton() {
  return <div className="min-h-[420px] rounded-md border border-red-950/15 bg-white/40" />;
}

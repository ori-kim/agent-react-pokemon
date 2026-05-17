import { useInfiniteQuery } from "@tanstack/react-query";
import { Star } from "lucide-react";
import { useEffect, useRef } from "react";
import { createPokemonFeatureEntry, pokemonCatalogQueryOptions } from "@/features/pokemon-catalog";
import { ComposeFeature } from "@/shared/composition/component/compose-feature";
import { cn } from "@/shared/shadcn/utils";
import { filterPokemonList } from "./filter-pokemon-list";
import { usePokemonBookmarks } from "./pokemon-bookmarks";
import { mergePokemonListPages } from "./pokemon-list-pages";

const listPageSize = 24;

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

type PokemonSelectionKey = number | string;

type PokemonDexListPanelProps = {
  filterQuery: string;
  selectedPokemon: PokemonSelectionKey;
  onSelectPokemon: (pokemon: PokemonSelectionKey) => void;
  showBookmarksOnly: boolean;
};

export function PokemonDexListPanel({
  filterQuery,
  onSelectPokemon,
  selectedPokemon,
  showBookmarksOnly,
}: PokemonDexListPanelProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const loadMoreRef = useRef<HTMLButtonElement>(null);
  const listQuery = useInfiniteQuery(
    pokemonCatalogQueryOptions.infiniteList({
      limit: listPageSize,
    }),
  );
  const { bookmarkedPokemonIds, togglePokemonBookmark } = usePokemonBookmarks();
  const mergedList = listQuery.data ? mergePokemonListPages(listQuery.data.pages) : undefined;
  const filteredItems = mergedList
    ? filterPokemonList({
        bookmarkedPokemonIds,
        items: mergedList.items,
        query: filterQuery,
        showBookmarksOnly,
      })
    : [];

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    const loadMoreButton = loadMoreRef.current;

    if (
      !scrollContainer ||
      !loadMoreButton ||
      !listQuery.hasNextPage ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !listQuery.isFetchingNextPage) {
          void listQuery.fetchNextPage();
        }
      },
      {
        root: scrollContainer,
        rootMargin: "96px 0px",
      },
    );

    observer.observe(loadMoreButton);

    return () => observer.disconnect();
  }, [listQuery.fetchNextPage, listQuery.hasNextPage, listQuery.isFetchingNextPage]);

  return (
    <aside className="border-red-950/15 border-b bg-[#efe0b3] md:border-r md:border-b-0">
      <div className="border-red-950/15 border-b px-4 py-3">
        <h2 className="font-bold text-sm">포켓몬 목록</h2>
        {mergedList ? (
          <p className="mt-1 text-red-950/60 text-xs">
            전체 {mergedList.count}마리 중 {mergedList.items.length}마리 로드,{" "}
            {filteredItems.length}
            마리 표시
          </p>
        ) : null}
      </div>
      <div className="max-h-[520px] overflow-y-auto p-3" ref={scrollContainerRef}>
        {listQuery.isPending ? <PokemonListSkeleton /> : null}
        {listQuery.isError ? (
          <p className="rounded border border-red-950/15 bg-white/60 p-3 text-sm">
            목록을 불러오지 못했습니다.
          </p>
        ) : null}
        {mergedList ? (
          <div className="grid gap-2">
            {filteredItems.length > 0 ? (
              filteredItems.map((pokemon) => {
                const isSelected = isSelectedPokemon(selectedPokemon, pokemon.id, pokemon.name);
                const isBookmarked = bookmarkedPokemonIds.has(pokemon.id);

                return (
                  <div
                    className={cn(
                      "grid grid-cols-[1fr_38px] overflow-hidden rounded border transition",
                      isSelected
                        ? "border-red-950/30 bg-yellow-100"
                        : "border-red-950/15 bg-white/60 hover:bg-yellow-100",
                    )}
                    key={pokemon.id}
                  >
                    <ComposeFeature features={{ Pokemon: createPokemonFeatureEntry(pokemon) }}>
                      {({ Pokemon }) => (
                        <button
                          aria-current={isSelected ? "true" : undefined}
                          className="grid grid-cols-[48px_1fr] items-center px-3 py-2 text-left focus-visible:outline-2 focus-visible:outline-red-700"
                          onClick={() => onSelectPokemon(pokemon.name)}
                          type="button"
                        >
                          <Pokemon.IdBadge />
                          <Pokemon.NameTitle as="span" className="font-semibold text-sm" />
                        </button>
                      )}
                    </ComposeFeature>
                    <button
                      aria-label={`${pokemon.displayName} 북마크 ${isBookmarked ? "해제" : "추가"}`}
                      aria-pressed={isBookmarked}
                      className="grid place-items-center border-red-950/10 border-l text-red-950 transition hover:bg-yellow-200 focus-visible:outline-2 focus-visible:outline-red-700"
                      onClick={() => togglePokemonBookmark(pokemon.id)}
                      type="button"
                    >
                      <Star
                        className={cn(
                          "size-4",
                          isBookmarked ? "fill-yellow-300 text-yellow-600" : "text-red-950/40",
                        )}
                      />
                    </button>
                  </div>
                );
              })
            ) : (
              <p className="rounded border border-red-950/15 bg-white/60 p-3 text-sm">
                조건에 맞는 포켓몬이 없습니다.
              </p>
            )}
            {listQuery.hasNextPage ? (
              <button
                className="rounded border border-red-950/15 bg-white/50 px-3 py-2 font-semibold text-red-950/70 text-xs transition hover:bg-yellow-100"
                disabled={listQuery.isFetchingNextPage}
                onClick={() => listQuery.fetchNextPage()}
                ref={loadMoreRef}
                type="button"
              >
                {listQuery.isFetchingNextPage ? "불러오는 중..." : "더 불러오기"}
              </button>
            ) : (
              <p className="px-2 py-1 text-center text-red-950/50 text-xs">
                모든 포켓몬을 불러왔습니다.
              </p>
            )}
          </div>
        ) : null}
      </div>
    </aside>
  );
}

const isSelectedPokemon = (
  selectedPokemon: PokemonSelectionKey,
  pokemonId: number,
  pokemonName: string,
): boolean => {
  const selectedText = String(selectedPokemon).toLowerCase();

  return (
    selectedPokemon === pokemonId ||
    selectedText === pokemonName ||
    selectedText === String(pokemonId)
  );
};

function PokemonListSkeleton() {
  return (
    <div className="grid gap-2">
      {listSkeletonRows.map((row) => (
        <div className="h-10 rounded border border-red-950/10 bg-white/40" key={row} />
      ))}
    </div>
  );
}

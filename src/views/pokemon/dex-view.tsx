import { Suspense, useState } from "react";
import { SectionErrorBoundary } from "@/shared/composition/component/section-error-boundary";
import {
  PokemonDexControlsPanel,
  type PokemonDexFilterState,
  pokemonDexFilterInitialState,
} from "@/usecases/pokemon-dex-controls";
import { PokemonDexDetailPanel } from "@/usecases/pokemon-dex-detail";
import { PokemonDexListPanel } from "@/usecases/pokemon-dex-list";

export function PokemonDexView() {
  return (
    <SectionErrorBoundary>
      <Suspense fallback={<PokemonDexSkeleton />}>
        <PokemonDexBrowserLayout />
      </Suspense>
    </SectionErrorBoundary>
  );
}

function PokemonDexBrowserLayout() {
  const [filter, setFilter] = useState<PokemonDexFilterState>(pokemonDexFilterInitialState);
  const [selectedPokemon, setSelectedPokemon] = useState<number | string>("bulbasaur");

  const selectPokemon = (pokemon: number | string) => {
    setSelectedPokemon(pokemon);
  };

  return (
    <section className="min-h-[680px] overflow-hidden rounded-md border border-red-950/15 bg-[#f6e7bd] text-red-950 shadow-[0_10px_0_#2f2118]">
      <div className="border-red-950/20 border-b bg-[#c9322b] px-5 py-4 text-white">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-bold text-yellow-200 text-xs uppercase tracking-normal">
              포켓몬 도감
            </p>
            <h1 className="font-black text-3xl">도감</h1>
          </div>
          <PokemonDexControlsPanel
            onFilterChange={setFilter}
            onSearchPokemon={setSelectedPokemon}
          />
        </div>
      </div>

      <div className="grid gap-0 md:grid-cols-[280px_1fr]">
        <PokemonDexListPanel
          filterQuery={filter.query}
          onSelectPokemon={selectPokemon}
          selectedPokemon={selectedPokemon}
          showBookmarksOnly={filter.showBookmarksOnly}
        />
        <PokemonDexDetailPanel selectedPokemon={selectedPokemon} />
      </div>
    </section>
  );
}

function PokemonDexSkeleton() {
  return <div className="min-h-[520px] rounded-md border border-border bg-card" />;
}

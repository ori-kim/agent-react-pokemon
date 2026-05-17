import { useQuery } from "@tanstack/react-query";
import { createPokemonFeatureEntry, pokemonCatalogQueryOptions } from "@/features/pokemon-catalog";
import { ComposeFeature } from "@/shared/composition/component/compose-feature";

type PokemonSelectionKey = number | string;

type PokemonDexDetailPanelProps = {
  selectedPokemon: PokemonSelectionKey;
};

export function PokemonDexDetailPanel({ selectedPokemon }: PokemonDexDetailPanelProps) {
  const detailQuery = useQuery(pokemonCatalogQueryOptions.detail({ idOrName: selectedPokemon }));
  const detail = detailQuery.data;

  return (
    <div className="min-h-[560px] bg-[#f9edc8] p-5">
      {detailQuery.isPending ? <PokemonDetailSkeleton /> : null}
      {detailQuery.isError ? (
        <div className="rounded-md border border-red-950/15 bg-white/60 p-5">
          <h2 className="font-bold text-lg">검색 결과 없음</h2>
          <p className="mt-1 text-red-950/70 text-sm">다른 이름이나 ID를 입력해 주세요.</p>
        </div>
      ) : null}
      {detail ? (
        <ComposeFeature features={{ Pokemon: createPokemonFeatureEntry(detail) }}>
          {({ Pokemon }) => (
            <article className="grid gap-5 lg:grid-cols-[280px_1fr]">
              <div className="rounded-md border border-red-950/15 bg-white/50 p-4">
                <div className="aspect-square rounded-md border border-red-950/10 bg-[#d9ecf2] p-4">
                  <Pokemon.Artwork />
                </div>
                <div className="mt-4">
                  <Pokemon.TypeList />
                </div>
              </div>

              <div className="grid gap-4">
                <div className="rounded-md border border-red-950/15 bg-white/55 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <Pokemon.IdBadge className="text-sm" />
                      <Pokemon.NameTitle />
                    </div>
                    <Pokemon.TotalStats />
                  </div>
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                  <section className="rounded-md border border-red-950/15 bg-white/55 p-4">
                    <h3 className="mb-3 font-bold">종족값</h3>
                    <Pokemon.StatList />
                  </section>
                  <section className="rounded-md border border-red-950/15 bg-white/55 p-4">
                    <h3 className="mb-3 font-bold">특성</h3>
                    <Pokemon.Abilities />
                  </section>
                </div>

                <section className="rounded-md border border-red-950/15 bg-white/55 p-4">
                  <h3 className="mb-3 font-bold">진화</h3>
                  <Pokemon.Evolution />
                </section>
              </div>
            </article>
          )}
        </ComposeFeature>
      ) : null}
    </div>
  );
}

function PokemonDetailSkeleton() {
  return <div className="min-h-[420px] rounded-md border border-red-950/15 bg-white/40" />;
}

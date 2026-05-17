import { Suspense } from "react";
import { SectionErrorBoundary } from "@/shared/composition/component/section-error-boundary";
import { PokemonDexBrowserPanel } from "@/usecases/pokemon-dex-browser";

export function PokemonDexView() {
  return (
    <SectionErrorBoundary>
      <Suspense fallback={<PokemonDexSkeleton />}>
        <PokemonDexBrowserPanel />
      </Suspense>
    </SectionErrorBoundary>
  );
}

function PokemonDexSkeleton() {
  return <div className="min-h-[520px] rounded-md border border-border bg-card" />;
}

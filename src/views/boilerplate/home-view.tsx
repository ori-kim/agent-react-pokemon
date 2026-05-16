import { Suspense } from "react";
import { SectionErrorBoundary } from "@/shared/composition/component/section-error-boundary";
import { BoilerplateOverviewPanel } from "@/usecases/boilerplate-overview";

export function BoilerplateHomeView() {
  return (
    <SectionErrorBoundary>
      <Suspense fallback={<BoilerplateHomeSkeleton />}>
        <BoilerplateOverviewPanel />
      </Suspense>
    </SectionErrorBoundary>
  );
}

function BoilerplateHomeSkeleton() {
  return <div className="h-40 rounded-md bg-muted" />;
}

import {
  BoilerplateStackFeature,
  type BoilerplateStackItem,
  BoilerplateStackPanel,
} from "@/features/boilerplate-stack";
import {
  ComposeProvider,
  createProviderEntry,
} from "@/shared/composition/component/compose-provider";

const STACK_ITEMS = [
  {
    id: "router",
    label: "TanStack Router",
    description: "Vite app adapter 아래에서 route와 view 경계를 분리한다.",
  },
  {
    id: "biome",
    label: "Biome",
    description: "format, lint, GritQL plugin으로 결정적 패턴을 검증한다.",
  },
  {
    id: "ui",
    label: "shadcn/ui + Base UI",
    description: "shared UI와 accessibility primitive를 작은 building block으로 둔다.",
  },
] satisfies readonly BoilerplateStackItem[];

export function BoilerplateOverviewPanel() {
  return (
    <ComposeProvider
      providers={[createProviderEntry(BoilerplateStackFeature, { value: STACK_ITEMS })]}
    >
      <BoilerplateStackPanel />
    </ComposeProvider>
  );
}

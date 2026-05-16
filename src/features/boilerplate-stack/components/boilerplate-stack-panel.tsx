import { CollapsiblePanel } from "@/shared/base-ui/component/collapsible-panel";
import { useBoilerplateStackFeature } from "./boilerplate-stack-feature";

export function BoilerplateStackPanel() {
  const { items } = useBoilerplateStackFeature();

  return (
    <section className="grid gap-4">
      <div className="grid gap-2">
        <h1 className="font-semibold text-2xl">Agent React Boilerplate</h1>
        <p className="max-w-2xl text-muted-foreground text-sm">
          Bun, TanStack Router, Biome, shadcn/ui 스타일, Base UI primitive를 기준으로 결정적인 UI
          골조를 시작한다.
        </p>
      </div>
      <CollapsiblePanel title="Stack skeleton" defaultOpen>
        <ul className="grid gap-3">
          {items.map((item) => (
            <li className="rounded-md border border-border bg-card p-4" key={item.id}>
              <h2 className="font-medium text-card-foreground text-sm">{item.label}</h2>
              <p className="mt-1 text-muted-foreground text-sm">{item.description}</p>
            </li>
          ))}
        </ul>
      </CollapsiblePanel>
    </section>
  );
}

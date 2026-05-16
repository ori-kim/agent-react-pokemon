import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

type ScaffoldArgs = {
  feature: string;
  model: string;
  flow: string;
};

const readArg = (name: string): string | null => {
  const index = Bun.argv.indexOf(`--${name}`);
  if (index === -1) return null;
  return Bun.argv[index + 1] ?? null;
};

const requireKebab = (name: string, value: string): void => {
  if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(value)) {
    throw new Error(`${name} must be kebab-case: ${value}`);
  }
};

const toPascalCase = (value: string): string => {
  return value
    .split("-")
    .map((part) => `${part[0]?.toUpperCase() ?? ""}${part.slice(1)}`)
    .join("");
};

const writeNewFile = (path: string, content: string): void => {
  if (existsSync(path)) throw new Error(`${path} already exists`);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
};

const args: ScaffoldArgs = {
  feature: readArg("feature") ?? "",
  model: readArg("model") ?? "",
  flow: readArg("flow") ?? "overview",
};

requireKebab("feature", args.feature);
requireKebab("model", args.model);
requireKebab("flow", args.flow);

const featureModel = `${args.feature}-${args.model}`;
const featureModelName = toPascalCase(featureModel);
const usecaseName = `${args.feature}-${args.model}-${args.flow}`;
const usecaseComponentName = `${toPascalCase(usecaseName)}Panel`;

writeNewFile(
  `src/features/${args.feature}/models/${featureModel}.ts`,
  `export type ${featureModelName} = {
  id: string;
  label: string;
};
`,
);

writeNewFile(
  `src/features/${args.feature}/components/${featureModel}-feature.tsx`,
  `import { createContext, useContext, type PropsWithChildren } from "react";
import type { ${featureModelName} } from "../models/${featureModel}";

type ${featureModelName}FeatureValue = {
  items: readonly ${featureModelName}[];
};

const ${featureModelName}FeatureContext = createContext<${featureModelName}FeatureValue | null>(null);

export type ${featureModelName}FeatureProps = PropsWithChildren<{
  value: readonly ${featureModelName}[];
}>;

export function ${featureModelName}Feature({ value, children }: ${featureModelName}FeatureProps) {
  return (
    <${featureModelName}FeatureContext.Provider value={{ items: value }}>
      {children}
    </${featureModelName}FeatureContext.Provider>
  );
}

export function use${featureModelName}Feature() {
  const context = useContext(${featureModelName}FeatureContext);
  if (!context) {
    throw new Error("use${featureModelName}Feature must be used within ${featureModelName}Feature");
  }
  return context;
}
`,
);

writeNewFile(
  `src/features/${args.feature}/components/${featureModel}-panel.tsx`,
  `import { use${featureModelName}Feature } from "./${featureModel}-feature";

export function ${featureModelName}Panel() {
  const { items } = use${featureModelName}Feature();

  return (
    <section>
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.label}</li>
        ))}
      </ul>
    </section>
  );
}
`,
);

writeNewFile(
  `src/features/${args.feature}/index.ts`,
  `export { ${featureModelName}Feature, use${featureModelName}Feature } from "./components/${featureModel}-feature";
export type { ${featureModelName}FeatureProps } from "./components/${featureModel}-feature";
export { ${featureModelName}Panel } from "./components/${featureModel}-panel";
export type { ${featureModelName} } from "./models/${featureModel}";
`,
);

writeNewFile(
  `src/usecases/${usecaseName}/index.ts`,
  `export { ${usecaseComponentName} } from "./${usecaseName}-panel";
`,
);

writeNewFile(
  `src/usecases/${usecaseName}/${usecaseName}-panel.tsx`,
  `import { ${featureModelName}Feature, ${featureModelName}Panel, type ${featureModelName} } from "@/features/${args.feature}";
import { ComposeProvider, createProviderEntry } from "@/shared/composition/component/compose-provider";

const ITEMS = [
  { id: "first", label: "First item" },
] satisfies readonly ${featureModelName}[];

export function ${usecaseComponentName}() {
  return (
    <ComposeProvider providers={[createProviderEntry(${featureModelName}Feature, { value: ITEMS })]}>
      <${featureModelName}Panel />
    </ComposeProvider>
  );
}
`,
);

console.log(`scaffolded feature ${args.feature} with model ${args.model}`);

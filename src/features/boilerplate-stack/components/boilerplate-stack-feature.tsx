import { createContext, type PropsWithChildren, useContext } from "react";
import type { BoilerplateStackItem } from "../models/boilerplate-stack";

type BoilerplateStackFeatureValue = {
  items: readonly BoilerplateStackItem[];
};

const BoilerplateStackFeatureContext = createContext<BoilerplateStackFeatureValue | null>(null);

export type BoilerplateStackFeatureProps = PropsWithChildren<{
  value: readonly BoilerplateStackItem[];
}>;

export function BoilerplateStackFeature({ value, children }: BoilerplateStackFeatureProps) {
  return (
    <BoilerplateStackFeatureContext.Provider value={{ items: value }}>
      {children}
    </BoilerplateStackFeatureContext.Provider>
  );
}

export function useBoilerplateStackFeature() {
  const context = useContext(BoilerplateStackFeatureContext);
  if (!context) {
    throw new Error("useBoilerplateStackFeature must be used within BoilerplateStackFeature");
  }
  return context;
}

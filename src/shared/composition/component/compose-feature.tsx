import type { ReactNode } from "react";

export type FeatureComponent<TData, TApi> = (props: {
  data: TData;
  children: (api: TApi) => ReactNode;
}) => ReactNode;

export type FeatureEntry<TData = unknown, TApi = unknown> = readonly [
  Feature: FeatureComponent<TData, TApi>,
  data: TData,
];

type ErasedFeatureComponent = (props: {
  data: unknown;
  children: (api: unknown) => ReactNode;
}) => ReactNode;

type AnyFeatureEntry = readonly [Feature: FeatureComponent<never, unknown>, data: unknown];

type FeatureApi<TEntry> = TEntry extends FeatureEntry<infer _TData, infer TApi> ? TApi : never;

type FeatureEntryMap = Record<string, AnyFeatureEntry>;

type FeatureApiMap<TFeatures extends FeatureEntryMap> = {
  [TKey in keyof TFeatures]: FeatureApi<TFeatures[TKey]>;
};

export const createFeatureEntry = <TData, TApi>(
  Feature: FeatureComponent<TData, TApi>,
  data: TData,
): FeatureEntry<TData, TApi> => [Feature, data] as const;

export type ComposeFeatureProps<TFeatures extends FeatureEntryMap> = {
  features: TFeatures;
  children: (features: FeatureApiMap<TFeatures>) => ReactNode;
};

export function ComposeFeature<TFeatures extends FeatureEntryMap>({
  children,
  features,
}: ComposeFeatureProps<TFeatures>) {
  const entries = Object.entries(features) as Array<[keyof TFeatures, TFeatures[keyof TFeatures]]>;

  const renderAt = (index: number, featureApis: Partial<FeatureApiMap<TFeatures>>): ReactNode => {
    const entry = entries[index];

    if (!entry) {
      return children(featureApis as FeatureApiMap<TFeatures>);
    }

    const [key, [Feature, data]] = entry;
    const ErasedFeature = Feature as unknown as ErasedFeatureComponent;

    return (
      <ErasedFeature data={data}>
        {(api) =>
          renderAt(index + 1, {
            ...featureApis,
            [key]: api,
          })
        }
      </ErasedFeature>
    );
  };

  return renderAt(0, {});
}

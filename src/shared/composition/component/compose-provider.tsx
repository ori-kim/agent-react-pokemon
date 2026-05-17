import type { PropsWithChildren, ReactNode } from "react";

type ProviderComponent<TProps extends object> = (props: PropsWithChildren<TProps>) => ReactNode;

export type ComposeProviderEntry = readonly [
  Provider: ProviderComponent<object>,
  props: object,
  key: string,
];

export const createProviderEntry = <TProps extends object>(
  Provider: ProviderComponent<TProps>,
  props: TProps,
): ComposeProviderEntry => {
  return [Provider as ProviderComponent<object>, props, Provider.name] as const;
};

export type ComposeProviderProps = {
  providers: readonly ComposeProviderEntry[];
  children: ReactNode;
};

export function ComposeProvider({ providers, children }: ComposeProviderProps) {
  return providers.reduceRight((currentChildren, [Provider, props, key]) => {
    return (
      <Provider key={key} {...props}>
        {currentChildren}
      </Provider>
    );
  }, children);
}

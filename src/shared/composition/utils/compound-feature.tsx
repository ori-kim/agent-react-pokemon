import { type Context, createContext, type ReactNode, useContext } from "react";
import { createFeatureEntry, type FeatureEntry } from "../component/compose-feature";

type ModelKey<TModel extends object> = Extract<keyof TModel, string>;

type ReactDevToolsTarget = {
  displayName?: string;
};

type ReactDevToolsNamed<TTarget> = TTarget & {
  displayName: string;
};

type LeafComponentArgs<
  TModel extends object,
  TProps extends object,
  TKeys extends readonly ModelKey<TModel>[],
> = {
  data: Pick<TModel, TKeys[number]>;
  props: TProps;
};

type LeafConfig<
  TModel extends object,
  TProps extends object,
  TKeys extends readonly ModelKey<TModel>[],
> = {
  data: TKeys;
  component: (args: LeafComponentArgs<TModel, TProps, TKeys>) => ReactNode;
};

type LeafDefinition<
  TModel extends object,
  TProps extends object,
  TKeys extends readonly ModelKey<TModel>[],
> = LeafConfig<TModel, TProps, TKeys> & {
  readonly __props?: TProps;
};

type AnyLeafDefinition<TModel extends object> = {
  data: readonly ModelKey<TModel>[];
  component: unknown;
};

type LeafFactory<TModel extends object> = {
  <const TKeys extends readonly ModelKey<TModel>[]>(
    config: LeafConfig<TModel, object, TKeys>,
  ): LeafDefinition<TModel, object, TKeys>;
  <TProps extends object>(): <const TKeys extends readonly ModelKey<TModel>[]>(
    config: LeafConfig<TModel, TProps, TKeys>,
  ) => LeafDefinition<TModel, TProps, TKeys>;
};

type LeafProps<TLeaf> = TLeaf extends { readonly __props?: infer TProps }
  ? TProps extends object
    ? TProps
    : object
  : object;

type LeafKeys<TModel extends object, TLeaf> = TLeaf extends {
  data: readonly (infer TKey)[];
}
  ? Extract<TKey, ModelKey<TModel>>
  : never;

type MissingCompoundDataKeys<
  TModel extends object,
  TData extends Partial<TModel>,
  TKeys extends ModelKey<TModel>,
> = TKeys extends keyof TData ? (undefined extends TData[TKeys] ? TKeys : never) : TKeys;

type RequireCompoundData<
  TModel extends object,
  TData extends Partial<TModel>,
  TKeys extends ModelKey<TModel>,
> = [MissingCompoundDataKeys<TModel, TData, TKeys>] extends [never]
  ? object
  : {
      __missingCompoundDataField__: MissingCompoundDataKeys<TModel, TData, TKeys>;
    };

type CompoundLeafApi<TModel extends object, TData extends Partial<TModel>, TLeaf> = (
  props: LeafProps<TLeaf> & RequireCompoundData<TModel, TData, LeafKeys<TModel, TLeaf>>,
) => ReactNode;

type AnyLeafDefinitionMap<TModel extends object> = Record<string, AnyLeafDefinition<TModel>>;

export type CompoundApi<
  TModel extends object,
  TData extends Partial<TModel>,
  TDefinition extends AnyLeafDefinitionMap<TModel>,
> = {
  [TKey in keyof TDefinition]: CompoundLeafApi<TModel, TData, TDefinition[TKey]>;
};

export type CompoundFeatureArtifact<
  TModel extends object,
  TDefinition extends AnyLeafDefinitionMap<TModel>,
> = {
  Context: ReactDevToolsNamed<Context<Partial<TModel> | null>>;
  Feature: ReactDevToolsNamed<
    <TData extends Partial<TModel>>(props: {
      data: TData;
      children: (compound: CompoundApi<TModel, TData, TDefinition>) => ReactNode;
    }) => ReactNode
  >;
  compound: {
    [TKey in keyof TDefinition]: ReactDevToolsNamed<
      CompoundLeafApi<TModel, Partial<TModel>, TDefinition[TKey]>
    >;
  };
  createEntry: <TData extends Partial<TModel>>(
    data: TData,
  ) => FeatureEntry<TData, CompoundApi<TModel, TData, TDefinition>>;
};

export namespace CompoundFeature {
  export type Data<TArtifact> =
    TArtifact extends CompoundFeatureArtifact<infer TModel, infer _TDefinition>
      ? Partial<TModel>
      : never;

  export type Api<TArtifact, TData extends Data<TArtifact>> =
    TArtifact extends CompoundFeatureArtifact<infer TModel, infer TDefinition>
      ? CompoundApi<TModel, TData, TDefinition>
      : never;
}

const setDisplayName = <TTarget,>(target: TTarget, displayName: string) => {
  (target as ReactDevToolsTarget).displayName = displayName;

  return target as ReactDevToolsNamed<TTarget>;
};

const createLeafFactory = <TModel extends object>(): LeafFactory<TModel> =>
  ((config?: unknown) => {
    if (config === undefined) {
      return (nextConfig: unknown) => nextConfig;
    }

    return config;
  }) as LeafFactory<TModel>;

export const createLeaf = <TModel extends object>() => createLeafFactory<TModel>();

const selectLeafData = <TModel extends object, TKeys extends readonly ModelKey<TModel>[]>(
  data: Partial<TModel>,
  keys: TKeys,
  scope: string,
  leafName: string,
): Pick<TModel, TKeys[number]> => {
  const selectedData = {} as Partial<Pick<TModel, TKeys[number]>>;

  for (const key of keys) {
    const value = data[key];

    if (value === undefined) {
      throw new Error(`${scope}.${leafName} data is missing '${String(key)}'.`);
    }

    selectedData[key] = value as TModel[TKeys[number]];
  }

  return selectedData as Pick<TModel, TKeys[number]>;
};

export function createCompoundFeature<TModel extends object>(scope: string) {
  return <const TDefinition extends AnyLeafDefinitionMap<TModel>>(
    define: TDefinition | ((leaf: LeafFactory<TModel>) => TDefinition),
  ): CompoundFeatureArtifact<TModel, TDefinition> => {
    const Context = setDisplayName(createContext<Partial<TModel> | null>(null), `${scope}.Context`);
    const definition = typeof define === "function" ? define(createLeafFactory<TModel>()) : define;

    const useCompoundData = () => {
      const data = useContext(Context);

      if (!data) {
        throw new Error(`${scope}.Feature data is missing.`);
      }

      return data;
    };

    const compoundEntries = Object.entries(definition).map(([leafName, leafDefinition]) => {
      const LeafComponent = (props: object) => {
        const data = useCompoundData();
        const selectedData = selectLeafData(data, leafDefinition.data, scope, leafName);
        const component = leafDefinition.component as (args: {
          data: typeof selectedData;
          props: object;
        }) => ReactNode;

        return component({
          data: selectedData,
          props,
        });
      };

      return [leafName, setDisplayName(LeafComponent, `${scope}.${leafName}`)] as const;
    });

    const compound = Object.fromEntries(compoundEntries) as unknown as CompoundFeatureArtifact<
      TModel,
      TDefinition
    >["compound"];

    const Feature = setDisplayName(function CompoundFeatureProvider<TData extends Partial<TModel>>({
      children,
      data,
    }: {
      data: TData;
      children: (compound: CompoundApi<TModel, TData, TDefinition>) => ReactNode;
    }) {
      return (
        <Context.Provider value={data}>
          {children(compound as CompoundApi<TModel, TData, TDefinition>)}
        </Context.Provider>
      );
    }, `${scope}.Feature`);

    return {
      Context,
      Feature,
      compound,
      createEntry: <TData extends Partial<TModel>>(data: TData) =>
        createFeatureEntry<TData, CompoundApi<TModel, TData, TDefinition>>(Feature, data),
    };
  };
}

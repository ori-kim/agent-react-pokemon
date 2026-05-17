type ReactDevToolsTarget = {
  displayName?: string;
};

type ReactDevToolsNamed<TTarget> = TTarget & {
  displayName: string;
};

export function setPokemonDevToolsName<TTarget>(
  target: TTarget,
  displayName: string,
): ReactDevToolsNamed<TTarget> {
  (target as ReactDevToolsTarget).displayName = displayName;

  return target as ReactDevToolsNamed<TTarget>;
}

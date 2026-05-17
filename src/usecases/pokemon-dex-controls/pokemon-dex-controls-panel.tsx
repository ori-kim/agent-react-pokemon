import { Search } from "lucide-react";
import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import {
  PokemonBookmarksOnlyField,
  type PokemonCatalogFilterForm,
  PokemonSearchField,
  pokemonCatalogFilterFormDefaultValues,
  pokemonCatalogFilterFormSchema,
} from "@/features/pokemon-catalog";
import { Button } from "@/shared/shadcn/component/button";

export type PokemonDexFilterState = PokemonCatalogFilterForm;

export const pokemonDexFilterInitialState = pokemonCatalogFilterFormDefaultValues;

type PokemonDexControlsPanelProps = {
  onFilterChange: (filter: PokemonDexFilterState) => void;
  onSearchPokemon: (pokemon: string) => void;
};

export function PokemonDexControlsPanel({
  onFilterChange,
  onSearchPokemon,
}: PokemonDexControlsPanelProps) {
  const form = useForm<PokemonCatalogFilterForm>({
    defaultValues: pokemonCatalogFilterFormDefaultValues,
  });
  const query = useWatch({ control: form.control, name: "query" }) ?? "";
  const showBookmarksOnly = useWatch({ control: form.control, name: "showBookmarksOnly" }) ?? false;

  useEffect(() => {
    onFilterChange(
      pokemonCatalogFilterFormSchema.parse({
        query,
        showBookmarksOnly,
      }),
    );
  }, [onFilterChange, query, showBookmarksOnly]);

  const submitSearch = form.handleSubmit((values) => {
    const filter = pokemonCatalogFilterFormSchema.parse(values);

    if (filter.query.length > 0) {
      onSearchPokemon(filter.query);
    }
  });

  return (
    <form className="grid w-full gap-2 md:max-w-xl" onSubmit={submitSearch}>
      <div className="flex gap-2">
        <PokemonSearchField control={form.control} />
        <Button
          aria-label="포켓몬 검색"
          className="bg-yellow-300 text-red-950 hover:bg-yellow-200"
          size="icon"
          type="submit"
        >
          <Search />
        </Button>
      </div>
      <PokemonBookmarksOnlyField control={form.control} />
    </form>
  );
}

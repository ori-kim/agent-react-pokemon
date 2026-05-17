import type { Control } from "react-hook-form";
import { FormCheckboxField, FormTextField } from "@/shared/form/component";
import type { PokemonCatalogFilterForm } from "../../api/schemas";

type PokemonCatalogFilterFieldProps = {
  control: Control<PokemonCatalogFilterForm>;
};

export function PokemonSearchField({ control }: PokemonCatalogFilterFieldProps) {
  return (
    <FormTextField
      control={control}
      inputClassName="border-red-950/30 bg-white text-red-950 placeholder:text-red-950/40"
      label="포켓몬 검색"
      labelClassName="sr-only"
      name="query"
      placeholder="한글 이름, 영문 이름 또는 번호"
    />
  );
}

export function PokemonBookmarksOnlyField({ control }: PokemonCatalogFilterFieldProps) {
  return (
    <FormCheckboxField
      className="text-yellow-50"
      control={control}
      label="북마크만 보기"
      name="showBookmarksOnly"
    />
  );
}

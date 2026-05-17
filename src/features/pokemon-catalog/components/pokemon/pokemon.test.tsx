import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ComposeFeature } from "@/shared/composition/component/compose-feature";
import type { PokemonDetail, PokemonSummary } from "../../api/schemas";
import {
  createPokemonFeatureEntry,
  PokemonDataContext,
  PokemonFeature,
  pokemonCompound,
} from "./pokemon";
import { PokemonEvolutionChain } from "./pokemon-evolution-chain";
import { PokemonStatList } from "./pokemon-stat-list";
import { PokemonTypeBadge } from "./pokemon-type-badge";

const pokemonSummary = {
  displayName: "피카츄",
  id: 25,
  name: "pikachu",
} satisfies PokemonSummary;

const pokemonDetail = {
  ...pokemonSummary,
  abilities: [
    {
      displayName: "정전기",
      isHidden: false,
      name: "static",
    },
  ],
  artwork: {
    frontDefault: "https://img.example/pikachu.png",
    official: "https://img.example/pikachu-official.png",
  },
  baseExperience: 112,
  baseStats: {
    attack: 55,
    defense: 40,
    hp: 35,
    specialAttack: 50,
    specialDefense: 50,
    speed: 90,
  },
  evolutionChain: [pokemonSummary].map((pokemon) => ({
    ...pokemon,
    stage: 1,
  })),
  height: 4,
  totalBaseStats: 320,
  types: [
    {
      displayName: "전기",
      name: "electric",
    },
  ],
  weight: 60,
} satisfies PokemonDetail;

describe("PokemonFeature", () => {
  it("marks feature components with stable React DevTools display names", () => {
    expect(PokemonFeature.displayName).toBe("PokemonCatalog.Pokemon.Feature");
    expect(PokemonDataContext.displayName).toBe("PokemonCatalog.Pokemon.Context");
    expect(pokemonCompound.IdBadge.displayName).toBe("PokemonCatalog.Pokemon.IdBadge");
    expect(pokemonCompound.NameTitle.displayName).toBe("PokemonCatalog.Pokemon.NameTitle");
    expect(pokemonCompound.Artwork.displayName).toBe("PokemonCatalog.Pokemon.Artwork");
    expect(pokemonCompound.TypeList.displayName).toBe("PokemonCatalog.Pokemon.TypeList");
    expect(pokemonCompound.TotalStats.displayName).toBe("PokemonCatalog.Pokemon.TotalStats");
    expect(pokemonCompound.StatList.displayName).toBe("PokemonCatalog.Pokemon.StatList");
    expect(pokemonCompound.Abilities.displayName).toBe("PokemonCatalog.Pokemon.Abilities");
    expect(pokemonCompound.Evolution.displayName).toBe("PokemonCatalog.Pokemon.Evolution");
    expect(PokemonStatList.displayName).toBe("PokemonCatalog.PokemonStatList");
    expect(PokemonTypeBadge.displayName).toBe("PokemonCatalog.PokemonTypeBadge");
    expect(PokemonEvolutionChain.displayName).toBe("PokemonCatalog.PokemonEvolutionChain");
  });

  it("renders summary-safe compound components", () => {
    const markup = renderToStaticMarkup(
      <PokemonFeature data={pokemonSummary}>
        {(Pokemon) => (
          <>
            <Pokemon.IdBadge />
            <Pokemon.NameTitle as="span" />
          </>
        )}
      </PokemonFeature>,
    );

    expect(markup).toContain("#025");
    expect(markup).toContain("피카츄");
  });

  it("composes through ComposeFeature with summary data", () => {
    const markup = renderToStaticMarkup(
      <ComposeFeature features={{ Pokemon: createPokemonFeatureEntry(pokemonSummary) }}>
        {({ Pokemon }) => (
          <>
            <Pokemon.IdBadge />
            <Pokemon.NameTitle as="span" />
          </>
        )}
      </ComposeFeature>,
    );

    expect(markup).toContain("#025");
    expect(markup).toContain("피카츄");
  });

  it("renders detail compound components", () => {
    const markup = renderToStaticMarkup(
      <PokemonFeature data={pokemonDetail}>
        {(Pokemon) => (
          <>
            <Pokemon.TotalStats />
            <Pokemon.TypeList />
            <Pokemon.StatList />
            <Pokemon.Abilities />
            <Pokemon.Evolution />
          </>
        )}
      </PokemonFeature>,
    );

    expect(markup).toContain("320");
    expect(markup).toContain("전기");
    expect(markup).toContain("정전기");
  });

  it("rejects detail-only leaves when summary data is provided", () => {
    <PokemonFeature data={pokemonSummary}>
      {(Pokemon) => (
        <>
          <Pokemon.NameTitle />
          {/* @ts-expect-error summary data does not include artwork */}
          <Pokemon.Artwork />
        </>
      )}
    </PokemonFeature>;
  });
});

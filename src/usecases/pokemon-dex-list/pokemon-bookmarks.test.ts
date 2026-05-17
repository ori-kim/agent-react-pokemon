import { describe, expect, it } from "vitest";
import {
  parsePokemonBookmarkIds,
  serializePokemonBookmarkIds,
  togglePokemonBookmarkId,
} from "./pokemon-bookmarks";

describe("pokemon bookmark storage helpers", () => {
  it("serializes bookmark ids in a stable sorted array", () => {
    expect(serializePokemonBookmarkIds(new Set([25, 1, 4]))).toBe("[1,4,25]");
  });

  it("ignores invalid persisted values when parsing bookmark ids", () => {
    expect(parsePokemonBookmarkIds('[25,"oops",-1,0,4.5,1]')).toEqual(new Set([1, 25]));
    expect(parsePokemonBookmarkIds("not-json")).toEqual(new Set());
  });

  it("toggles one bookmark id without mutating the previous set", () => {
    const previous = new Set([1, 25]);
    const removed = togglePokemonBookmarkId(previous, 25);
    const added = togglePokemonBookmarkId(previous, 4);

    expect(removed).toEqual(new Set([1]));
    expect(added).toEqual(new Set([1, 4, 25]));
    expect(previous).toEqual(new Set([1, 25]));
  });
});

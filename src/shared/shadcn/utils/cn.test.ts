import { describe, expect, it } from "bun:test";
import { cn } from "./cn";

describe("cn", () => {
  it("merges class names and lets later Tailwind classes win", () => {
    expect(cn("px-2", "px-4", false && "hidden")).toBe("px-4");
  });
});

import { describe, expect, it } from "vitest";
import packageJson from "../package.json" with { type: "json" };

describe("project scripts", () => {
  it("runs React Doctor as part of lint and ci verification", () => {
    const scripts = packageJson.scripts as Record<string, string | undefined>;

    expect(scripts["check:react-doctor"]).toEqual(expect.stringContaining("react-doctor@latest"));
    expect(scripts["check:react-doctor"]).toEqual(expect.stringContaining("-y"));
    expect(scripts["check:react-doctor"]).toEqual(expect.stringContaining("--fail-on error"));
    expect(scripts.lint).toEqual(expect.stringContaining("check:react-doctor"));
    expect(scripts.ci).toEqual(expect.stringContaining("bun run lint"));
  });
});

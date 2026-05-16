import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOTS = ["AGENTS.md", ".agents", "docs", "src"] as const;
const MAX_LINES = 300;

const markdownFiles = (path: string): string[] => {
  const stat = statSync(path);
  if (stat.isFile()) return path.endsWith(".md") ? [path] : [];

  return readdirSync(path).flatMap((entry) => markdownFiles(join(path, entry)));
};

const failures = ROOTS.flatMap((root) => markdownFiles(root))
  .map((file) => ({
    file,
    lines: readFileSync(file, "utf8").split("\n").length,
  }))
  .filter(({ lines }) => lines > MAX_LINES);

if (failures.length > 0) {
  for (const failure of failures) {
    console.error(`${failure.file}: ${failure.lines} lines`);
  }
  process.exit(1);
}

console.log(`docs line check passed (${MAX_LINES} lines max)`);

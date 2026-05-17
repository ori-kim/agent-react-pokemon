import { readdirSync, readFileSync, statSync } from "node:fs";
import { basename, dirname, join, relative } from "node:path";

const SOURCE_ROOT = "src";
const SOURCE_EXTENSIONS = [".ts", ".tsx"] as const;
const FORBIDDEN_INTRINSIC_TAGS =
  /<(a|article|aside|button|div|footer|form|h[1-6]|header|input|label|li|main|nav|ol|p|section|span|ul)\b/;
const EXTERNAL_EFFECT_PATTERN =
  /\b(useEffect|window\.|document\.|localStorage|sessionStorage|Date\.now\(\)|new Date\(\s*\)|Math\.random\(\))/;

const sourceFiles = (path: string): string[] => {
  const stat = statSync(path);
  if (stat.isFile()) {
    return SOURCE_EXTENSIONS.some((extension) => path.endsWith(extension)) ? [path] : [];
  }

  return readdirSync(path).flatMap((entry) => sourceFiles(join(path, entry)));
};

const importSpecifiers = (source: string): string[] => {
  const specs: string[] = [];
  const pattern = /from\s+["']([^"']+)["']|import\(\s*["']([^"']+)["']\s*\)/g;
  for (const match of source.matchAll(pattern)) {
    const value = match[1] ?? match[2];
    if (value) specs.push(value);
  }
  return specs;
};

const layerOfFile = (file: string): string | null => {
  const normalized = relative(SOURCE_ROOT, file);
  return normalized.split("/")[0] ?? null;
};

const layerOfAlias = (specifier: string): string | null => {
  if (!specifier.startsWith("@/")) return null;
  return specifier.slice(2).split("/")[0] ?? null;
};

const featureNameOfFile = (file: string): string | null => {
  const parts = relative(SOURCE_ROOT, file).split("/");
  if (parts[0] !== "features") return null;
  return parts[1] ?? null;
};

const featureNameOfAlias = (specifier: string): string | null => {
  const parts = specifier.slice(2).split("/");
  if (parts[0] !== "features") return null;
  return parts[1] ?? null;
};

const isUnder = (file: string, segment: string): boolean =>
  relative(SOURCE_ROOT, file).includes(segment);

const isGeneratedSharedPrimitive = (file: string): boolean => file.startsWith("src/shared/shadcn/");

const failures: string[] = [];

for (const file of sourceFiles(SOURCE_ROOT)) {
  const source = readFileSync(file, "utf8");
  const layer = layerOfFile(file);
  const parts = relative(SOURCE_ROOT, file).split("/");

  if (layer === "shared") {
    const sharedPackage = parts[1];
    const sharedKind = parts[2];
    if (!sharedPackage || !["component", "utils"].includes(sharedKind ?? "")) {
      failures.push(
        `${file}: shared files must live under src/shared/{package}/component or utils`,
      );
    }
  }

  if (source.includes("Object.assign(")) {
    failures.push(`${file}: Object.assign based component namespace API is not allowed`);
  }

  if (
    (file.startsWith("src/shared/") ||
      (file.startsWith("src/features/") &&
        !isUnder(file, "/api/") &&
        !isUnder(file, "/server/") &&
        !isUnder(file, "/adapters/"))) &&
    !isGeneratedSharedPrimitive(file) &&
    EXTERNAL_EFFECT_PATTERN.test(source)
  ) {
    failures.push(`${file}: shared/feature UI must not connect external effect sources directly`);
  }

  if (basename(file).endsWith("-feature.tsx") && FORBIDDEN_INTRINSIC_TAGS.test(source)) {
    failures.push(`${file}: *Feature components must be provider-only and render no DOM wrapper`);
  }

  for (const specifier of importSpecifiers(source)) {
    const targetLayer = layerOfAlias(specifier);
    if (!targetLayer) continue;

    if (layer === "app" && !file.startsWith("src/app/server/")) {
      if (!["app", "views", "shared"].includes(targetLayer)) {
        failures.push(`${file}: app UI adapter cannot import ${specifier}`);
      }
    }

    if (file.startsWith("src/app/server/")) {
      if (["views", "usecases"].includes(targetLayer)) {
        failures.push(`${file}: app server adapter cannot import ${specifier}`);
      }
    }

    if (layer === "views" && ["app", "features"].includes(targetLayer)) {
      failures.push(`${file}: view cannot import ${specifier}`);
    }

    if (layer === "usecases" && ["app", "views", "usecases"].includes(targetLayer)) {
      failures.push(`${file}: usecase cannot import ${specifier}`);
    }

    if (layer === "features") {
      const currentFeature = featureNameOfFile(file);
      const importedFeature = featureNameOfAlias(specifier);
      const isProviderAdapter = relative(SOURCE_ROOT, dirname(file)).includes("/adapters/");
      const importsOtherFeature = importedFeature && importedFeature !== currentFeature;

      if (["app", "views", "usecases"].includes(targetLayer)) {
        failures.push(`${file}: feature cannot import ${specifier}`);
      }

      if (importsOtherFeature && !isProviderAdapter) {
        failures.push(`${file}: feature cannot deep import another feature (${specifier})`);
      }
    }

    if (layer === "shared" && ["app", "views", "usecases", "features"].includes(targetLayer)) {
      failures.push(`${file}: shared cannot import ${specifier}`);
    }
  }
}

if (failures.length > 0) {
  for (const failure of failures) console.error(failure);
  process.exit(1);
}

console.log("architecture check passed");

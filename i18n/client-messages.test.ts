import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import uk from "@/messages/uk.json";
import { SERVER_ONLY_NAMESPACES, clientMessages } from "./client-messages";

const SOURCE_DIRS = ["app", "features", "entities", "components", "hooks", "lib"];

const sourceFiles = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(path);
    return /\.tsx?$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name) ? [path] : [];
  });

describe("clientMessages", () => {
  it("drops the server-only namespaces and keeps the rest", () => {
    const client = clientMessages(uk);
    for (const namespace of SERVER_ONLY_NAMESPACES) expect(client).not.toHaveProperty(namespace);
    expect(client.product).toEqual(uk.product);
  });

  // useTranslations may run in the browser: a namespace dropped from the provider would render as raw keys there.
  it("drops nothing a file using useTranslations reads", () => {
    const offenders = SOURCE_DIRS.flatMap(sourceFiles).flatMap((file) => {
      const source = readFileSync(file, "utf8");
      if (!source.includes("useTranslations(")) return [];
      return SERVER_ONLY_NAMESPACES.filter((namespace) =>
        new RegExp(`useTranslations\\(\\s*["'\`]${namespace}\\b|["'\`]${namespace}\\.`).test(source),
      ).map((namespace) => `${file}: ${namespace}`);
    });
    expect(offenders).toEqual([]);
  });
});

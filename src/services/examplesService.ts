import { z } from "zod";
import type { ExamplesManifest } from "@/types/examples";

const MANIFEST_URL = "/examples/manifest.json";

const examplePathSchema = z
  .string()
  .regex(
    /^\/examples\/(agents|prompts)\/[a-z0-9][a-z0-9-]*(?:\.prompt)?\.md$/i,
    {
      message:
        "Example paths must point to markdown files under /examples/agents or /examples/prompts",
    },
  );

const exampleItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  filename: z
    .string()
    .min(1)
    .regex(/(?:\.prompt)?\.md$/i),
  path: examplePathSchema,
});

const exampleCategorySchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  items: z.array(exampleItemSchema).min(1),
});

const examplesManifestSchema = z.object({
  agents: exampleCategorySchema,
  prompts: exampleCategorySchema,
});

/**
 * Fetches the examples manifest from the public directory.
 * @returns The examples manifest with agents and prompts metadata
 * @throws Error if fetching or parsing fails
 */
export async function fetchExamplesManifest(): Promise<ExamplesManifest> {
  const response = await fetch(MANIFEST_URL);

  if (!response.ok) {
    throw new Error(
      `Failed to fetch examples manifest: ${response.status} ${response.statusText}`,
    );
  }

  const data = await response.json();
  return examplesManifestSchema.parse(data) satisfies ExamplesManifest;
}

/**
 * Fetches the raw markdown content of an example file.
 * @param path The path to the markdown file (e.g., "/examples/agents/security-reviewer.md")
 * @returns The raw markdown content as a string
 * @throws Error if fetching fails
 */
export async function fetchExampleContent(path: string): Promise<string> {
  const safePath = examplePathSchema.parse(path);
  const response = await fetch(safePath);

  if (!response.ok) {
    throw new Error(
      `Failed to fetch example content: ${response.status} ${response.statusText}`,
    );
  }

  return response.text();
}

/**
 * Gets the download URL for an example file.
 * @param path The path to the file
 * @returns The full URL for downloading
 */
export function getDownloadUrl(path: string): string {
  return examplePathSchema.parse(path);
}

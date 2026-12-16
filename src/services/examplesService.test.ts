import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import {
  fetchExampleContent,
  fetchExamplesManifest,
  getDownloadUrl,
} from "./examplesService";

describe("examplesService", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  test("fetches and validates examples manifest", async () => {
    const manifest = {
      agents: {
        title: "Agents",
        description: "Agent examples",
        items: [
          {
            id: "agent-1",
            title: "Agent 1",
            description: "Desc",
            filename: "agent-1.md",
            path: "/examples/agents/agent-1.md",
          },
        ],
      },
      prompts: {
        title: "Prompts",
        description: "Prompt examples",
        items: [
          {
            id: "prompt-1",
            title: "Prompt 1",
            description: "Desc",
            filename: "prompt-1.prompt.md",
            path: "/examples/prompts/prompt-1.prompt.md",
          },
        ],
      },
    };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(manifest),
    });

    await expect(fetchExamplesManifest()).resolves.toEqual(manifest);
  });

  test("rejects invalid manifest entries", async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          agents: {
            title: "Agents",
            description: "Agent examples",
            items: [
              {
                id: "agent-1",
                title: "Agent 1",
                description: "Desc",
                filename: "agent-1.md",
                path: "/examples/agents/../secrets.md",
              },
            ],
          },
          prompts: {
            title: "Prompts",
            description: "Prompt examples",
            items: [],
          },
        }),
    });

    await expect(fetchExamplesManifest()).rejects.toThrow();
  });

  test("fetchExampleContent rejects dangerous or invalid paths", async () => {
    await expect(fetchExampleContent("javascript:alert(1)")).rejects.toThrow();
    await expect(
      fetchExampleContent("/examples/agents/../../etc/passwd"),
    ).rejects.toThrow();
    await expect(
      fetchExampleContent("/examples/agents/bad.txt"),
    ).rejects.toThrow();
  });

  test("getDownloadUrl rejects invalid paths", () => {
    expect(() => getDownloadUrl("javascript:alert(1)")).toThrow();
  });
});

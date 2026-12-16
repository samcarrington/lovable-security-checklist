import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { fetchResourcesData } from "./resourcesService";

describe("resourcesService", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  test("fetches resources data with valid urls", async () => {
    const data = {
      owasp: {
        title: "OWASP",
        description: "OWASP links",
        categories: [
          {
            id: "cat-1",
            title: "Category 1",
            links: [
              {
                id: "link-1",
                title: "Link 1",
                url: "https://example.com",
                description: "Desc",
              },
            ],
          },
        ],
      },
      agenticEngineering: {
        title: "Agentic",
        description: "Agentic links",
        categories: [
          {
            id: "cat-2",
            title: "Category 2",
            links: [
              {
                id: "link-2",
                title: "Link 2",
                url: "http://example.com",
                description: "Desc",
              },
            ],
          },
        ],
      },
    };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(data),
    });

    await expect(fetchResourcesData()).resolves.toEqual(data);
  });

  test("rejects javascript resource urls", async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          owasp: {
            title: "OWASP",
            description: "OWASP links",
            categories: [
              {
                id: "cat-1",
                title: "Category 1",
                links: [
                  {
                    id: "link-1",
                    title: "Link 1",
                    url: "javascript:alert(1)",
                    description: "Desc",
                  },
                ],
              },
            ],
          },
          agenticEngineering: {
            title: "Agentic",
            description: "Agentic links",
            categories: [],
          },
        }),
    });

    await expect(fetchResourcesData()).rejects.toThrow();
  });
});

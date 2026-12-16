import { z } from "zod";
import { isValidExternalUrl } from "@/lib/urlValidation";
import type { ResourcePage, ResourcesData } from "@/types/resources";

const RESOURCES_URL = "/resources-data.json";

const safeExternalUrlSchema = z.string().refine(isValidExternalUrl, {
  message: "Resource URLs must be valid http(s) URLs",
});

const resourceLinkSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  url: safeExternalUrlSchema,
  description: z.string().min(1),
  checklistSection: z.string().min(1).optional(),
});

const resourceCategorySchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  links: z.array(resourceLinkSchema).min(1),
});

const resourcePageSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  categories: z.array(resourceCategorySchema).min(1),
});

const resourcesDataSchema = z.object({
  owasp: resourcePageSchema,
  agenticEngineering: resourcePageSchema,
});

/**
 * Fetches all resources data from the public directory.
 * @returns The complete resources data with OWASP and agentic engineering links
 * @throws Error if fetching or parsing fails
 */
export async function fetchResourcesData(): Promise<ResourcesData> {
  const response = await fetch(RESOURCES_URL);

  if (!response.ok) {
    throw new Error(
      `Failed to fetch resources data: ${response.status} ${response.statusText}`,
    );
  }

  const data = await response.json();
  return resourcesDataSchema.parse(data) satisfies ResourcesData;
}

/**
 * Fetches only the OWASP resources.
 * @returns The OWASP resource page data
 */
export async function fetchOWASPResources(): Promise<ResourcePage> {
  const data = await fetchResourcesData();
  return data.owasp;
}

/**
 * Fetches only the agentic engineering resources.
 * @returns The agentic engineering resource page data
 */
export async function fetchAgenticEngineeringResources(): Promise<ResourcePage> {
  const data = await fetchResourcesData();
  return data.agenticEngineering;
}

import { servicesConfig } from "@/config/services";
import type { ServiceContentEntry } from "@/types";

export {
  getAllDivisionsCatalog,
  getAllIndividualServices,
  getDivisionCatalogBySlug,
  getIndividualService,
  serviceCatalog,
} from "./catalog";
export { servicesPageContent } from "./services-page";

export function getAllServiceContent(): readonly ServiceContentEntry[] {
  return servicesConfig;
}

export function getServiceContentBySlug(
  slug: string,
): ServiceContentEntry | undefined {
  return servicesConfig.find((service) => service.slug === slug);
}

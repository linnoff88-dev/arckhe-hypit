import { createAdmissionPackageFacet } from "@hypit/hypit/admission";
import { createProducerPackageFacet } from "@hypit/hypit/producer";
import { createMarkupSurfaceFacet } from "@hypit/hypit/markup";
import { portraitMattingSurface, volcengARCKHÉttingDefinition, volcengARCKHÉttingModuleRef } from "./index.js";
import { decodePortraitMattingSurface } from "./surface.js";

export const hypitPackage = {
  format: "hypit.package@1" as const,
  modules: [{ manifest: volcengARCKHÉttingDefinition.manifest }],
  facets: [
    ...[volcengARCKHÉttingDefinition.component].flatMap((component) => [createProducerPackageFacet(component), createAdmissionPackageFacet(component)]),volcengARCKHÉttingDefinition.facet, createMarkupSurfaceFacet({
    module: volcengARCKHÉttingModuleRef, declaration: portraitMattingSurface, handler: decodePortraitMattingSurface,
  })],
};
export default hypitPackage;

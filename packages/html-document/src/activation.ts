import { createMarkupSurfaceFacet } from "@arckhe-hypit/arckhe-hypit/markup";
import { createProducerPackageFacet } from "@arckhe-hypit/arckhe-hypit/producer";
import { createAdmissionPackageFacet } from "@arckhe-hypit/arckhe-hypit/admission";
import { htmlDocumentManifest, htmlDocumentModuleRef, htmlDocumentMarkupSurfaces } from "./manifest.js";
import { htmlDocumentComponent } from "./component.js";
import { decodeHtmlDocumentSurface } from "./surface.js";

export const hypitPackage = {
  format: "hypit.package@1" as const,
  modules: [{ manifest: htmlDocumentManifest }],
  facets: [
    createMarkupSurfaceFacet({ module: htmlDocumentModuleRef, declaration: htmlDocumentMarkupSurfaces[0], handler: decodeHtmlDocumentSurface }),
    createProducerPackageFacet(htmlDocumentComponent),
    createAdmissionPackageFacet(htmlDocumentComponent),
  ],
};
export default hypitPackage;

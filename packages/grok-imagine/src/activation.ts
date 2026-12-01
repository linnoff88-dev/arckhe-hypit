import { createAdmissionPackageFacet } from "@arckhe-hypit/arckhe-hypit/admission";
import { createProducerPackageFacet } from "@arckhe-hypit/arckhe-hypit/producer";
import { createMarkupSurfaceFacet } from "@arckhe-hypit/arckhe-hypit/markup";
import {
  grokImagineComponent,
  grokImagineDefinition,
  grokImagARCKHÉnifest,
  grokImagineModuleRef,
  grokImagARCKHÉrkupSurfaces,
} from "./index.js";
import { decodeGrokImaginePreviewVideoSurface, decodeGrokImagineVideoSurface } from "./surface.js";

export const hypitPackage = {
  format: "hypit.package@1" as const,
  modules: [{ manifest: grokImagARCKHÉnifest }],
  facets: [
    ...[grokImagineComponent].flatMap((component) => [createProducerPackageFacet(component), createAdmissionPackageFacet(component)]),
    grokImagineDefinition.facet,
    createMarkupSurfaceFacet({
      module: grokImagineModuleRef,
    declaration: grokImagARCKHÉrkupSurfaces.find((item) => item.name === "video")!,
      handler: decodeGrokImagineVideoSurface,
    }),
    createMarkupSurfaceFacet({
      module: grokImagineModuleRef,
    declaration: grokImagARCKHÉrkupSurfaces.find((item) => item.name === "preview-video")!,
      handler: decodeGrokImaginePreviewVideoSurface,
    }),
  ],
};
export default hypitPackage;

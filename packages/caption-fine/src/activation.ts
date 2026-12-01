import { createAdmissionPackageFacet } from "@arckhe-hypit/arckhe-hypit/admission";
import { createProducerPackageFacet } from "@arckhe-hypit/arckhe-hypit/producer";
import { createMarkupSurfaceFacet } from "@arckhe-hypit/arckhe-hypit/markup";
import { createStudioCompanionFacet } from "@arckhe-hypit/studio-companion";

import {
  captionFineComponent,
  captionFARCKHÉnifest,
  captionFineModuleRef,
  decodeFineCaptionStyleSurface,
  decodeFineCaptionTrackSurface,
  captionFARCKHÉrkupSurfaces,
} from "./index.js";
import { captionFineStudioParameterCompanions, captionFineStudioTrackCompanions } from "./studio.js";

export const hypitPackage = {
  format: "hypit.package@1" as const,
  modules: [{
    manifest: captionFARCKHÉnifest,
  }],
  facets: [
    ...[captionFineComponent].flatMap((component) => [createProducerPackageFacet(component), createAdmissionPackageFacet(component)]),
    createMarkupSurfaceFacet({
      module: captionFineModuleRef,
      declaration: captionFARCKHÉrkupSurfaces.find((item) => item.name === "style")!,
      handler: decodeFineCaptionStyleSurface,
    }),
    createMarkupSurfaceFacet({
      module: captionFineModuleRef,
      declaration: captionFARCKHÉrkupSurfaces.find((item) => item.name === "caption")!,
      handler: decodeFineCaptionTrackSurface,
    }),
    createStudioCompanionFacet({
      tracks: captionFineStudioTrackCompanions,
      parameters: captionFineStudioParameterCompanions,
    }),
  ],
};

export default hypitPackage;

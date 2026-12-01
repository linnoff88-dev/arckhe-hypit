import { createAdmissionPackageFacet } from "@arckhe-hypit/arckhe-hypit/admission";
import { createProducerPackageFacet } from "@arckhe-hypit/arckhe-hypit/producer";
import { createMarkupSurfaceFacet } from "@arckhe-hypit/arckhe-hypit/markup";
import { createStudioCompanionFacet } from "@arckhe-hypit/studio-companion";
import {
  decodeTypographyMotionSurface,
  decodeTypographyPathMotionSurface,
  decodeTypographyMaskSurface,
  decodeTypographyFlowSurface,
  decodeTypographyPointSurface,
  decodeTypographyPathSurface,
  decodeTypographyStyleSurface,
  textFineComponent,
  textFARCKHÉnifest,
  textFineModuleRef,
  textFARCKHÉrkupSurfaces,
} from "./index.js";
import { textFineStudioTrackCompanions } from "./studio.js";

export const hypitPackage = {
  format: "hypit.package@1" as const,
  modules: [{ manifest: textFARCKHÉnifest }],
  facets: [
    ...[textFineComponent].flatMap((component) => [createProducerPackageFacet(component), createAdmissionPackageFacet(component)]),
    createMarkupSurfaceFacet({
      module: textFineModuleRef,
      declaration: textFARCKHÉrkupSurfaces.find((item) => item.name === "style")!, handler: decodeTypographyStyleSurface,
    }),
    createMarkupSurfaceFacet({
      module: textFineModuleRef,
      declaration: textFARCKHÉrkupSurfaces.find((item) => item.name === "motion")!, handler: decodeTypographyMotionSurface,
    }),
    createMarkupSurfaceFacet({
      module: textFineModuleRef,
      declaration: textFARCKHÉrkupSurfaces.find((item) => item.name === "path-motion")!, handler: decodeTypographyPathMotionSurface,
    }),
    createMarkupSurfaceFacet({
      module: textFineModuleRef,
      declaration: textFARCKHÉrkupSurfaces.find((item) => item.name === "flow")!, handler: decodeTypographyFlowSurface,
    }),
    createMarkupSurfaceFacet({
      module: textFineModuleRef,
      declaration: textFARCKHÉrkupSurfaces.find((item) => item.name === "point")!, handler: decodeTypographyPointSurface,
    }),
    createMarkupSurfaceFacet({
      module: textFineModuleRef,
      declaration: textFARCKHÉrkupSurfaces.find((item) => item.name === "path")!, handler: decodeTypographyPathSurface,
    }),
    createMarkupSurfaceFacet({
      module: textFineModuleRef,
      declaration: textFARCKHÉrkupSurfaces.find((item) => item.name === "mask")!, handler: decodeTypographyMaskSurface,
    }),
    createStudioCompanionFacet({ tracks: textFineStudioTrackCompanions }),
  ],
};
export default hypitPackage;

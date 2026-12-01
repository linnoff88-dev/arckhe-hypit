import { createAdmissionPackageFacet } from "@arckhe-hypit/arckhe-hypit/admission";
import { createProducerPackageFacet } from "@arckhe-hypit/arckhe-hypit/producer";
import { createMarkupSurfaceFacet } from "@arckhe-hypit/arckhe-hypit/markup";

import {
  decodeImageComposeSurface,
  decodeImageTransformProgramSurface,
  decodeImageTransformSurface,
  imageComposeComponent,
  imageTransformComponent,
  imageOperationsManifest,
  imageOperationsModuleRef,
  imageOperationsMarkupSurfaces,
} from "./index.js";

export const hypitPackage = {
  format: "hypit.package@1" as const,
  modules: [{
    manifest: imageOperationsManifest,
  }],
  facets: [
    ...[imageTransformComponent, imageComposeComponent].flatMap((component) => [createProducerPackageFacet(component), createAdmissionPackageFacet(component)]),{
    ...createMarkupSurfaceFacet({
      module: imageOperationsModuleRef,
      declaration: imageOperationsMarkupSurfaces.find((item) => item.name === "program")!,
      handler: decodeImageTransformProgramSurface,
    }),
  }, {
    ...createMarkupSurfaceFacet({
      module: imageOperationsModuleRef,
      declaration: imageOperationsMarkupSurfaces.find((item) => item.name === "transform")!,
      handler: decodeImageTransformSurface,
    }),
  }, {
    ...createMarkupSurfaceFacet({
      module: imageOperationsModuleRef,
      declaration: imageOperationsMarkupSurfaces.find((item) => item.name === "compose")!,
      handler: decodeImageComposeSurface,
    }),
  }],
};

export default hypitPackage;

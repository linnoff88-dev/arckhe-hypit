import { createAdmissionPackageFacet } from "@arckhe-hypit/arckhe-hypit/admission";
import { createProducerPackageFacet } from "@arckhe-hypit/arckhe-hypit/producer";
import { createMarkupSurfaceFacet } from "@arckhe-hypit/arckhe-hypit/markup";
import { createStudioCompanionFacet } from "@arckhe-hypit/studio-companion";
import {
  decodeFilmSurface, filmComponent, filmManifest, filmModuleRef,
  filmMarkupSurfaces,
} from "./index.js";
import { filmStudioCompanions } from "./studio.js";

export const hypitPackage = {
  format: "hypit.package@1" as const,
  modules: [{ manifest: filmManifest }],
  facets: [
    ...[filmComponent].flatMap((component) => [createProducerPackageFacet(component), createAdmissionPackageFacet(component)]),
    createMarkupSurfaceFacet({
      module: filmModuleRef,
      declaration: filmMarkupSurfaces.find((item) => item.name === "film")!, handler: decodeFilmSurface,
    }),
    createStudioCompanionFacet({ films: filmStudioCompanions }),
  ],
};
export default hypitPackage;

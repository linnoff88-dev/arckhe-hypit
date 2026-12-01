import { createAdmissionPackageFacet } from "@arckhe-hypit/arckhe-hypit/admission";
import { createProducerPackageFacet } from "@arckhe-hypit/arckhe-hypit/producer";
import { narrativeComponent, narrativeManifest } from "./index.js";
export const hypitPackage = {
  format: "hypit.package@1" as const,
  modules: [{ manifest: narrativeManifest }],
  facets: [...[narrativeComponent].flatMap((component) => [createProducerPackageFacet(component), createAdmissionPackageFacet(component)])],
};
export default hypitPackage;

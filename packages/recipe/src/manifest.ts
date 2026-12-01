import type { ModuleManifest, TypeRef } from "@arckhe-hypit/protocol";

export const recipeModuleRef = { name: "@arckhe-hypit/recipe", version: "1" } as const;
export const recipeType = { module: recipeModuleRef, name: "Recipe" } satisfies TypeRef;
export const recipeFrontendId = "@arckhe-hypit/recipe@1";

export const recipeManifest: ModuleManifest = {
  format: "hypit.module@1",
  name: recipeModuleRef.name,
  version: recipeModuleRef.version,
  dependencies: [],
  types: [{
    name: recipeType.name,
  }],
  capabilities: [],
  producers: [],
};

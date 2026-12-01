import type {
  ModuleManifest,
  TypeRef,
} from "@arckhe-hypit/protocol";

export const blobModuleRef = { name: "@arckhe-hypit/blob", version: "1" } as const;

export const blobTypes = {
  blob: { module: blobModuleRef, name: "Blob" },
} satisfies Record<string, TypeRef>;

export const blobManifest: ModuleManifest = {
  format: "hypit.module@1",
  name: blobModuleRef.name,
  version: blobModuleRef.version,
  dependencies: [],
  types: [{ name: blobTypes.blob.name }],
  capabilities: [],
  producers: [],
};

export const blobDependency = {
  module: blobModuleRef,
} as const;

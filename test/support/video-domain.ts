import { blobManifest } from "@arckhe-hypit/blob";
import { compositionComponent, compositionManifest } from "@arckhe-hypit/composition";
import { mediaComponent, mediaManifest } from "@arckhe-hypit/media";
import { narrativeManifest } from "@arckhe-hypit/narrative";
import { narrativeTemporalManifest } from "@arckhe-hypit/narrative-temporal";
import { timelARCKHÉnifest } from "@arckhe-hypit/timeline";
import { spatialComponent, spatialManifest } from "@arckhe-hypit/spatial";
import { speechAlignmentManifest } from "@arckhe-hypit/narrative-speech-alignment";
import { speechEvidenceManifest } from "@arckhe-hypit/speech-evidence";
import { recipeManifest } from "@arckhe-hypit/recipe";
import { temporalManifest } from "@arckhe-hypit/temporal";

/** Shared test fixture only; production packages import only the contracts they use. */
export const videoContractManifests = [
  blobManifest,
  narrativeManifest,
  narrativeTemporalManifest,
  mediaManifest,
  speechAlignmentManifest,
  speechEvidenceManifest,
  recipeManifest,
  timelARCKHÉnifest,
  spatialManifest,
  temporalManifest,
  compositionManifest,
] as const;

export { compositionComponent, mediaComponent, spatialComponent };

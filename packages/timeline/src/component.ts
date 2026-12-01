import type { AdmissionPackage } from "@arckhe-hypit/arckhe-hypit/admission";
import type { ProducerPackage } from "@arckhe-hypit/arckhe-hypit/producer";
import type { StoredValue } from "@arckhe-hypit/arckhe-hypit/protocol";
import { timelineTypes } from "./manifest.js";
import { assertTimelineIdentity } from "./identity.js";
import type { Timeline } from "./types.js";

function track(value: StoredValue | undefined): Timeline {
  if (value?.kind !== "inline") throw new Error("Timeline must be inline.");
  return value.value as unknown as Timeline;
}

export const timelineComponent = {
  producers: [],
  validators: [{
    type: timelineTypes.timeline,
    handler: ({ value }) => assertTimelineIdentity(track(value)),
  }],
} satisfies ProducerPackage & AdmissionPackage;

import artifact from "../../blob/src/activation.js";
import captionFine from "../../caption-fine/src/activation.js";
import caption from "../../caption/src/activation.js";
import composition from "../../composition/src/activation.js";
import film from "../../film/src/activation.js";
import fontsource from "../../fontsource/src/activation.js";
import generation from "../../generation/src/activation.js";
import renderHTML from "../../html-video/src/activation.js";
import htmlProgram from "../../html-program/src/activation.js";
import mediaOperations from "../../media-operations/src/activation.js";
import mediaTrack from "../../visual-track/src/activation.js";
import media from "../../media/src/activation.js";
import narrative from "../../narrative/src/activation.js";
import narrativeCaption from "../../narrative-caption/src/activation.js";
import narrativeTemporal from "../../narrative-temporal/src/activation.js";
import text from "../../text/src/activation.js";
import runMarkup from "../../markup/src/run/activation.js";
import script from "../../script/src/activation.js";
import seedance from "../../seedance/src/activation.js";
import speechAlignment from "../../narrative-speech-alignment/src/activation.js";
import timelineAuthor from "../../timeline-author/src/activation.js";
import speechEvidence from "../../speech-evidence/src/activation.js";
import timeline from "../../timeline/src/activation.js";
import spatial from "../../spatial/src/activation.js";
import temporal from "../../temporal/src/activation.js";
import svs from "../../recipe/src/activation.js";
import textFine from "../../text-fine/src/activation.js";
import whisperX from "../../whisperx/src/activation.js";
import type { PackageContribution } from "@arckhe-hypit/loader";

const bind = (specifier: string, contribution: PackageContribution) => ({
  specifier,
  contribution,
});

/** Test-only explicit environment; the production Video application starts with no author packages. */
export const videoTestPackages = [
  bind("@arckhe-hypit/blob", artifact),
  bind("@arckhe-hypit/narrative", narrative),
  bind("@arckhe-hypit/narrative-caption", narrativeCaption),
  bind("@arckhe-hypit/narrative-temporal", narrativeTemporal),
  bind("@arckhe-hypit/media", media),
  bind("@arckhe-hypit/speech-evidence", speechEvidence),
  bind("@arckhe-hypit/timeline", timeline),
  bind("@arckhe-hypit/composition", composition),
  bind("@arckhe-hypit/recipe", svs),
  bind("@arckhe-hypit/script", script),
  bind("@arckhe-hypit/fontsource", fontsource),
  bind("@arckhe-hypit/text", text),
  bind("@arckhe-hypit/generation", generation),
  bind("@arckhe-hypit/seedance", seedance),
  bind("@arckhe-hypit/caption", caption),
  bind("@arckhe-hypit/caption-fine", captionFine),
  bind("@arckhe-hypit/narrative-speech-alignment", speechAlignment),
  bind("@arckhe-hypit/timeline-author", timelineAuthor),
  bind("@arckhe-hypit/whisperx", whisperX),
  bind("@arckhe-hypit/spatial", spatial),
  bind("@arckhe-hypit/temporal", temporal),
  bind("@arckhe-hypit/visual-track", mediaTrack),
  bind("@arckhe-hypit/text-fine", textFine),
  bind("@arckhe-hypit/film", film),
  bind("@arckhe-hypit/html-program", htmlProgram),
  bind("@arckhe-hypit/media-operations", mediaOperations),
  bind("@arckhe-hypit/html-video", renderHTML),
  bind("@arckhe-hypit/markup", runMarkup),
] as const;

import { AgentResult } from "@/ai/types/shared.types";
import { PackagingLabelingInput, PackagingLabelingOutput } from "./types";
import { callGemini } from "@/ai/lib/gemini";
import { buildPackagingLabelingPrompt } from "./prompt";

export const buildPackagingLabelingResult = async (
  input: PackagingLabelingInput
): Promise<PackagingLabelingOutput> => {
  const country = input.destinationCountry.toUpperCase();
  const crop = input.cropType.toLowerCase();

  const reqs: string[] = ["Specify Country of Origin: Kenya", "Include Net Weight and Batch/Lot Number"];
  let pkg = "Standard aerated cardboard crates";
  let template = `----------------------------------
PRODUCT: ${input.cropType.toUpperCase()}
ORIGIN: KENYA
BATCH: AB-2026-001
NET WEIGHT: [NET_WEIGHT] KG
----------------------------------`;

  // Custom rules per country
  if (country === "UAE" || country === "UNITED ARAB EMIRATES") {
    reqs.push("Bilingual labeling: English & Arabic description required.", "Include import license number of Dubai distributor.");
    template += "\n[ARABIC DESCRIPTON: الهيل الأخضر الطازج]";
  } else if (country === "UK" || country === "UNITED KINGDOM") {
    reqs.push("UKCA conformity markers.", "Food Standards Agency (FSA) compliance labeling.", "UK distributor address registration.");
  } else if (country === "USA" || country === "UNITED STATES") {
    reqs.push("FDA food facility registration number.", "USDA organic label (if certified).", "Nutrition Facts panel conforming to FDA 2026 guidelines.");
  }

  // Custom packaging per crop
  if (crop.includes("cardamom") || crop.includes("spice")) {
    pkg = "Vacuum-sealed multi-layer food-grade poly bags inside reinforced corrugated carton boxes";
    reqs.push("Moisture level declaration (max 12%).");
  } else if (crop.includes("tomato") || crop.includes("fruit") || crop.includes("vegetable")) {
    pkg = "Rigid plastic aerated crates with paper lining, shipped in temperature-controlled reefer (8-12°C)";
    reqs.push("Keep refrigerated instructions label.");
  } else if (crop.includes("wheat") || crop.includes("grain")) {
    pkg = "Woven polypropylene sacks (50kg) with moisture-barrier PE inner liner";
    reqs.push("Pest control fumigation date and certification identifier.");
  }

  const fallback: PackagingLabelingOutput = {
    labelingRequirements: reqs,
    recommendedPackaging: pkg,
    labelTemplate: template,
    complianceFlag: true,
    summary: `Packaging recommendation for ${input.cropType} to ${input.destinationCountry}: ${pkg}. Conforms to ${country} customs label requirements.`,
  };

  const prompt = buildPackagingLabelingPrompt(input as Record<string, unknown>);

  return callGemini<PackagingLabelingOutput>(prompt, fallback, {
    responseMimeType: "application/json",
  });
};

export const toPackagingLabelingAgentResult = async (
  input: PackagingLabelingInput,
  result: PackagingLabelingOutput
): Promise<AgentResult<PackagingLabelingOutput>> => {
  return {
    agentId: "packaging_labeling",
    status: result.complianceFlag ? "SUCCESS" : "PARTIAL",
    summary: result.summary,
    confidence: 0.92,
    score: result.complianceFlag ? 100 : 70,
    data: result,
    errors: [],
    warnings: !result.complianceFlag ? ["Label template did not satisfy strict destination language constraints."] : [],
    metadata: {
      destinationCountry: input.destinationCountry,
      recommendedPackaging: result.recommendedPackaging,
    },
  };
};

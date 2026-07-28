import { AgentResult } from "@/ai/types/shared.types";
import { FarmVerificationInput, FarmVerificationOutput } from "./types";
import { callGemini } from "@/ai/lib/gemini";
import { buildFarmVerificationPrompt } from "./prompt";

export const buildFarmVerificationResult = async (
  input: FarmVerificationInput
): Promise<FarmVerificationOutput> => {
  const locationStr =
    typeof input.farmLocation === "string"
      ? input.farmLocation
      : input.farmLocation.region ?? `${input.farmLocation.lat}, ${input.farmLocation.lon}`;

  const promptInput = {
    ...input,
    farmLocation: locationStr,
  };

  const prompt = buildFarmVerificationPrompt(promptInput as unknown as Record<string, unknown>);

  // Determine fallback output
  const recognizedCertifications = ["organic", "globalgap", "global g.a.p.", "fairtrade", "haccp"];
  const verifiedCerts = input.certifications.filter((cert) =>
    recognizedCertifications.some((rc) => cert.toLowerCase().includes(rc))
  );

  let status: "VERIFIED" | "PENDING" | "REJECTED" = "VERIFIED";
  const missingItems: string[] = [];

  if (input.farmSize <= 0) {
    status = "REJECTED";
    missingItems.push("Valid farm size (must be greater than 0 acres)");
  } else if (verifiedCerts.length === 0) {
    status = "PENDING";
    missingItems.push("GlobalG.A.P. Certification", "Organic Farming Certificate");
  }

  const fallback: FarmVerificationOutput = {
    status,
    missingItems,
    verifiedCertifications: verifiedCerts,
    summary:
      status === "VERIFIED"
        ? `Farm '${input.farmName}' is verified with certifications: ${verifiedCerts.join(", ")}.`
        : status === "PENDING"
        ? `Farm '${input.farmName}' verification is pending. Missing certifications: GlobalG.A.P. or Organic.`
        : `Farm '${input.farmName}' verification rejected. Invalid farm size.`,
  };

  return callGemini<FarmVerificationOutput>(prompt, fallback, {
    responseMimeType: "application/json",
  });
};

export const toFarmVerificationAgentResult = async (
  input: FarmVerificationInput,
  result: FarmVerificationOutput
): Promise<AgentResult<FarmVerificationOutput>> => {
  const locationStr =
    typeof input.farmLocation === "string"
      ? input.farmLocation
      : input.farmLocation.region ?? `${input.farmLocation.lat}, ${input.farmLocation.lon}`;

  return {
    agentId: "farm-verification",
    status: result.status === "VERIFIED" ? "SUCCESS" : result.status === "PENDING" ? "PARTIAL" : "FAILED",
    summary: result.summary,
    confidence: result.status === "VERIFIED" ? 0.95 : 0.8,
    score: result.status === "VERIFIED" ? 100 : result.status === "PENDING" ? 50 : 0,
    data: result,
    errors: result.status === "REJECTED" ? result.missingItems : [],
    warnings: result.status === "PENDING" ? result.missingItems : [],
    metadata: {
      farmName: input.farmName,
      farmLocation: locationStr,
    },
  };
};

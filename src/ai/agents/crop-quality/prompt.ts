export const buildCropQualityPrompt = (input: Record<string, unknown>): string => {
  return `You are the Crop Quality Inspection Agent for AgriBridge Global.
Analyze the following crop and inspect for quality grades, issues, and suitability for international export.

Crop Details:
- Crop Type: ${input.cropType ?? "N/A"}
- Declared Condition: ${input.cropCondition ?? "Healthy"}
- Crop Image URL: ${input.imageUrl ?? "None provided"}

Determine:
1. The quality grade ("A" for premium condition, "B" for minor issues, "C" for significant issues).
2. Export suitability score from 0 to 100.
3. List of detected issues (diseases, physical damage, color variations, etc.).

If the condition includes "spots", "yellowing", "mold", "insects", or "pests", adjust the grade to B or C and lower the score.
If there are no issues, assign grade "A" and suitability score > 90.

Respond ONLY with a JSON object in this format:
{
  "qualityGrade": "A" | "B" | "C",
  "detectedIssues": ["list of issues detected"],
  "exportSuitabilityScore": number,
  "summary": "Brief summary of quality grading and suitability assessment"
}`;
};

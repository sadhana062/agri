/**
 * Helper to call Google's Gemini API directly via HTTP fetch.
 * Falls back to local mock data/logic if GEMINI_API_KEY is not defined.
 */
export async function callGemini<T = string>(
  prompt: string,
  fallback: T,
  options?: { responseMimeType?: "application/json" | "text/plain" }
): Promise<T> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    // No API key - return the mock fallback
    return fallback;
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: prompt,
                },
              ],
            },
          ],
          generationConfig: {
            responseMimeType: options?.responseMimeType ?? "text/plain",
          },
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Gemini API returned HTTP status ${response.status}`);
    }

    const json = await response.json();
    const contentText = json?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!contentText) {
      throw new Error("Empty response received from Gemini API");
    }

    if (options?.responseMimeType === "application/json") {
      return JSON.parse(contentText) as T;
    }

    return contentText as unknown as T;
  } catch (error) {
    console.warn("Gemini API call failed, using fallback:", error);
    return fallback;
  }
}

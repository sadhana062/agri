/**
 * Helper to call Anthropic's Claude API directly via HTTP fetch.
 * Falls back to local mock data/logic if ANTHROPIC_API_KEY is not defined.
 */
export async function callClaude<T = string>(
  prompt: string,
  fallback: T,
  options?: { responseMimeType?: "application/json" | "text/plain"; model?: string }
): Promise<T> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  const model = options?.model ?? "claude-sonnet-5";

  if (!apiKey) {
    // No API key - return the mock fallback
    return fallback;
  }

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: model,
        max_tokens: 4000,
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`Claude API returned HTTP status ${response.status}`);
    }

    const json = await response.json();
    const contentText = json?.content?.[0]?.text;

    if (!contentText) {
      throw new Error("Empty response received from Claude API");
    }

    if (options?.responseMimeType === "application/json") {
      // Find JSON block if Claude wrapped it in ```json ... ```
      let cleanedText = contentText.trim();
      if (cleanedText.startsWith("```json")) {
        cleanedText = cleanedText.substring(7);
      }
      if (cleanedText.endsWith("```")) {
        cleanedText = cleanedText.substring(0, cleanedText.length - 3);
      }
      return JSON.parse(cleanedText.trim()) as T;
    }

    return contentText as unknown as T;
  } catch (error) {
    console.warn("Claude API call failed, using fallback:", error);
    return fallback;
  }
}

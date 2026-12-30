import { Router } from "express";

const router = Router();
const mlServiceUrl =
  process.env.ML_SERVICE_URL || "http://127.0.0.1:5000";
const validMoods = new Set(["Positive", "Neutral", "Negative"]);

router.post("/", async (request, response) => {
  const feedback = request.body?.feedback;

  if (typeof feedback !== "string" || !feedback.trim()) {
    return response
      .status(400)
      .json({ error: "Feedback must be a non-empty string." });
  }

  if (feedback.length > 2000) {
    return response
      .status(400)
      .json({ error: "Feedback must be 2000 characters or fewer." });
  }

  try {
    const mlResponse = await fetch(`${mlServiceUrl}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ feedback: feedback.trim() }),
      signal: AbortSignal.timeout(10000),
    });

    if (!mlResponse.ok) {
      return response
        .status(502)
        .json({ error: "The sentiment service could not analyze feedback." });
    }

    const result = await mlResponse.json();
    if (
      !validMoods.has(result.mood) ||
      typeof result.aspect !== "string" ||
      typeof result.insight !== "string"
    ) {
      return response
        .status(502)
        .json({ error: "The sentiment service returned an invalid response." });
    }

    return response.json({
      mood: result.mood,
      aspect: result.aspect,
      insight: result.insight,
    });
  } catch (error) {
    if (error.name === "TimeoutError" || error.name === "AbortError") {
      return response
        .status(504)
        .json({ error: "The sentiment service timed out." });
    }
    console.error("Sentiment service request failed:", error);
    return response
      .status(502)
      .json({ error: "The sentiment service could not be reached." });
  }
});

export default router;

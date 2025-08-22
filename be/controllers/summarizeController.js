import { getSummary } from "../utils/aiClient.js";

export const summarizeText = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: "Text is required" });

    const summary = await getSummary(text);
    res.json({ summary });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }

};

import axios from "axios";

export const getSummary = async (text) => {
  const apiKey = process.env.GROQAI_API_KEY;
  const response = await axios.post(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      model: "llama3-8b-8192", 
      messages: [
        { role: "system", content: "You are a helpful summarizer." },
        { role: "user", content: `Summarize the following text into concise bullet points:
          ${text}

          Guidelines:
          - Only include the most important information
          - Keep the points shorter than the original sentences
          - Avoid redundancy
          - Focus on facts, not filler
          - Summarize 25% of the whole text 
          `
        }
      ],
    },
    {
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
    }
  );
  return response.data.choices[0].message.content;
};

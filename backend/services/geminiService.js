import axios from "axios";

const askGemini = async (question) => {
  try {
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "google/gemini-2.5-flash",

        messages: [
          {
            role: "user",
            content: question,
          },
        ],

        temperature: 0.7,
        max_tokens: 300,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
      },
    );

    const answer = response.data.choices[0].message.content;

    console.log("AI responded successfully");

    return answer;
  } catch (error) {
    console.error("OpenRouter Error:", error.response?.data || error.message);

    throw new Error("Failed to get response from AI");
  }
};

export default askGemini;

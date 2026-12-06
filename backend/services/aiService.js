
const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const generateWithGroq = async (systemPrompt, userPrompt) => {
  try {
    const completion = await groq.chat.completions.create({
      model: process.env.GROQ_MODEL || "openai/gpt-oss-120b",

      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: userPrompt,
        },
      ],

      temperature: 0.7,
      max_completion_tokens: 2048,
    });

    const result = completion.choices[0].message.content;

    if (!result) {
      throw new Error("AI did not generate any response.");
    }

    return result.trim();

  } catch (error) {
    console.error("Groq API Error:", error.message);
    throw new Error("Unable to generate AI content. Please try again.");
  }
};

module.exports = generateWithGroq;

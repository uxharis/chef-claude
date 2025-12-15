// 1. Named import hi use karein (HfInference class nahi, functions use karein)
import { chatCompletion } from "@huggingface/inference";

const SYSTEM_PROMPT = `You are a chef. Suggest a recipe in markdown.`;

export async function getRecipeFromMistral(ingredientsArr) {
  const ingredientsString = ingredientsArr.join(", ");

  try {
    // 2. Direct chatCompletion use karein, isme 'deprecated' error nahi aayega
    const response = await chatCompletion({
      accessToken: import.meta.env.VITE_HF_ACCESS_TOKEN,
      // 3. Ye model use karein, ye serverless API par sabse stable hai (Free tier ke liye)
      model: "google/gemma-2-9b-it",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: `I have ${ingredientsString}. What can I cook?`,
        },
      ],
      max_tokens: 500,
    });

    return response.choices[0].message.content;
  } catch (err) {
    // 4. Detailed error log karein agar ab bhi error aaye
    console.error("HF ERROR:", err.message);

    // Agar Provider Error aata hai, toh iska matlab hai API Key loading issue hai
    if (err.message.includes("provider")) {
      return "Check your .env file: Vite variable might not be loading.";
    }
    return "Server Busy. Try again in 5 seconds.";
  }
}

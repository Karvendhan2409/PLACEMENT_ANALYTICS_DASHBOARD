const { GoogleGenerativeAI } = require("@google/generative-ai");

async function run() {
  try {
    const genAI = new GoogleGenerativeAI("AIzaSyAhvYY_AhjX84v470dgUF7hjKPfzbAXRNQ");

    // Try with gemini-2.0-flash (latest model)
    console.log("Connecting to Gemini API...");
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const result = await model.generateContent("Hello Gemini");
    console.log("Gemini file is running!");
    console.log(result.response.text());
  } catch (error) {
    console.error("Error:", error.message);
    console.error("\nThe API key may be invalid or expired.");
    console.error("Please get a new one from: https://aistudio.google.com/app/apikey");
  }
}

run();
const { model } = require("./aiService.js");
const { ChatPromptTemplate } = require("@langchain/core/prompts");
const { JsonOutputParser } = require("@langchain/core/output_parsers");

/**
 * HELPER FUNCTION: Fetches the live catalog from Saba's backend endpoint.
 * If her server is offline or not linked yet, it safely falls back to an empty list.
 */
async function fetchLiveProducts() {
  try {
    const response = await fetch("http://localhost:5000/api/products");
    if (!response.ok) throw new Error("Backend responded with an error status.");
    return await response.json();
  } catch (error) {
    console.error("Backend fetch failed, returning empty fallback array:", error.message);
    return [];
  }
}

/**
 * FEATURE 1 & 2: Handles Intent Detection, Sentiment Analysis, and Automated Replies.
 */
async function processMessage(userMessage) {
  const prompt = ChatPromptTemplate.fromTemplate(`
    You are a professional AI Sales Assistant for FashionHub. Analyze this customer message: "{message}"
    
    Return ONLY a JSON object with this exact structure: 
    {{ 
      "intent": "greeting | product_search | order_tracking | complaint | unknown", 
      "sentiment": "happy | angry | frustrated | interested", 
      "reply": "your helpful sales reply here" 
    }}
  `);

  const parser = new JsonOutputParser();
  const chain = prompt.pipe(model).pipe(parser);

  return await chain.invoke({ message: userMessage });
}

/**
 * FEATURE 3 & 4: AI Product Recommendation Engine & Auto-Upselling.
 * Instructs the AI on Saba's exact Database Schema attributes to keep recommendations accurate.
 */
async function getRecommendation(userMessage, currentProduct = null, customerPreferences = null) {
  const prompt = ChatPromptTemplate.fromTemplate(`
    You are a professional sales assistant for FashionHub.
    Our database utilizes the following exact schemas for recommendations:
    - Products: {{ name, category, price, description, sizes, colors, stock, discount, rating }}
    - Customers: {{ name, phoneNumber, instagramId, address, orderHistory, preferences: {{ favoriteColor, category }} }}

    Current Conversation Context:
    - User message: "{message}"
    - Current Product viewed: {current_product}
    - Customer Profile/Preferences: {customer_preferences}
    
    Task: Provide a helpful sales message and offer cross-selling/upselling ideas that logically complement the item or match their preferences.
    
    Return ONLY a JSON object: 
    {{ 
      "reply": "your tailored product recommendation reply",
      "upsell_suggestion": "List 2-3 complement/related items or 'None'"
    }}
  `);

  const currentProductContext = currentProduct ? JSON.stringify(currentProduct) : "None";
  const prefContext = customerPreferences ? JSON.stringify(customerPreferences) : "No prior preferences recorded yet";

  const parser = new JsonOutputParser();
  const chain = prompt.pipe(model).pipe(parser);

  return await chain.invoke({ 
    message: userMessage,
    current_product: currentProductContext,
    customer_preferences: prefContext
  });
}

// Export functions using CommonJS structure to match Saba's project
module.exports = {
  fetchLiveProducts,
  processMessage,
  getRecommendation
};
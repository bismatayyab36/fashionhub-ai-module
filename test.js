const { processMessage, getRecommendation } = require("./brain.js");

async function runTests() {
  console.log("--- Starting AI Tests ---\n");

  // 1. Simulating a regular customer message using processMessage
  const messageInput = "Hi! I want to report that my order hasn't arrived yet.";
  console.log(`Testing processMessage with input: "${messageInput}"`);
  
  const processResult = await processMessage(messageInput);
  console.log("Result from processMessage:", JSON.stringify(processResult, null, 2));
  console.log("\n--------------------------------------------------\n");

  // 2. Simulating a product recommendation test with database context!
  console.log("Testing getRecommendation with Product and Customer Context...");

  const userQuery = "Can you suggest something matching my style?";
  
  // This mimics a product item from Saba's database structure
  const currentProductItem = {
    name: "Black Casual Cotton Shirt",
    category: "Men's Clothing",
    price: 2499,
    colors: ["Black", "White"]
  };

  // This mimics a customer profile from Saba's database structure
  const customerProfile = {
    name: "Ali Ahmed",
    preferences: {
      favoriteColor: "Black",
      category: "Men's Clothing"
    }
  };

  const recommendationResult = await getRecommendation(userQuery, currentProductItem, customerProfile);
  
  console.log("Result from getRecommendation:", JSON.stringify(recommendationResult, null, 2));
}

runTests();
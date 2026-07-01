const { ChatGroq } = require("@langchain/groq");
const dotenv = require("dotenv");

// Load the environment variables from the .env file
dotenv.config();

// Create and export the model using CommonJS syntax
const model = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY,
  model: "llama-3.3-70b-versatile", 
  temperature: 0.5,
});

module.exports = { model };
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// CREATE - Add new product
router.post('/', async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ - Get all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// AI RECOMMENDATIONS - Get smart product matching and upselling ideas
// This path will be: POST /api/products/ai-recommend
router.post('/ai-recommend', async (req, res) => {
  try {
    // Dynamically require your updated brain.js module
    const { getRecommendation } = require('../brain');
    
    // Extract the incoming request details from the body
    const { userMessage, currentProductId, customerPreferences } = req.body;
    
    // Look up the actual viewed product from MongoDB if an ID was passed
    let currentProduct = null;
    if (currentProductId) {
      currentProduct = await Product.findById(currentProductId);
    }

    // Pass the real database data straight into your AI recommendation logic
    const aiResult = await getRecommendation(userMessage, currentProduct, customerPreferences);
    
    // Return the clean structured JSON back to the sender
    res.json(aiResult);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ - Get single product by ID
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE - Edit product by ID
router.put('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE - Remove product by ID
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// AI RECOMMENDATIONS - Get smart product matching and upselling ideas
// POST /api/products/ai-recommend
router.post('/ai-recommend', async (req, res) => {
  try {
    // Dynamically pull in your working AI functions
    const { getRecommendation } = require('../brain');
    
    const { userMessage, currentProductId, customerPreferences } = req.body;
    
    // Look up the actual product in her MongoDB if an ID was passed
    let currentProduct = null;
    if (currentProductId) {
      currentProduct = await Product.findById(currentProductId);
    }

    // Call your recommendation engine!
    const aiResult = await getRecommendation(userMessage, currentProduct, customerPreferences);
    
    res.json(aiResult);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
module.exports = router;
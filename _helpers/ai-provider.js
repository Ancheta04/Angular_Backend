/**
 * list_models.js
 * Lists all Gemini models available to your API key
 */

const axios = require('axios');
const config = require('./config.json');

async function listModels() {
  try {
    if (!config.ai || !config.ai.geminiApiKey) {
      throw new Error('Gemini API key not found in config.json (config.ai.geminiApiKey)');
    }

    const response = await axios.get(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${config.ai.geminiApiKey}`
    );

    console.log('✅ Available Gemini Models:\n');

    response.data.models.forEach((model) => {
      console.log(`• ${model.name}`);
      if (model.supportedGenerationMethods) {
        console.log(`  Methods: ${model.supportedGenerationMethods.join(', ')}`);
      }
      console.log('---');
    });

  } catch (error) {
    console.error(
      '❌ Failed to list models:',
      error.response?.data || error.message
    );
  }
}

listModels();

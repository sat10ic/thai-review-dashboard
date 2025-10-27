// OpenRouter Configuration
// Set environment variable: OPENROUTER_API_KEY

interface OpenRouterConfig {
  apiKey: string;
  baseUrl: string;
}

export function getOpenRouterConfig(): OpenRouterConfig {
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    throw new Error('OpenRouter API key not configured');
  }

  return {
    apiKey,
    baseUrl: 'https://openrouter.ai/api/v1',
  };
}

export async function translateWithOpenRouter(
  text: string,
  sourceLang = 'th',
  targetLang = 'en'
): Promise<string> {
  const { apiKey, baseUrl } = getOpenRouterConfig();

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': process.env.VERCEL_URL || 'http://localhost:3000',
    },
    body: JSON.stringify({
      model: 'scb10x/llama3.1-typhoon2-8b-instruct:free',
      messages: [
        {
          role: 'system',
          content: `You are a professional translator. Translate the following ${sourceLang === 'th' ? 'Thai' : 'text'} to ${targetLang === 'en' ? 'English' : 'target language'}. Provide only the translation, no explanations.`,
        },
        {
          role: 'user',
          content: text,
        },
      ],
      temperature: 0.3,
      max_tokens: 500,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(`OpenRouter API error: ${error.error?.message || response.statusText}`);
  }

  const data = await response.json();
  return data.choices[0]?.message?.content || '';
}

export async function analyzeSentiment(text: string): Promise<{
  sentiment_label: 'positive' | 'neutral' | 'negative';
  confidence: number;
}> {
  const { apiKey, baseUrl } = getOpenRouterConfig();

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': process.env.VERCEL_URL || 'http://localhost:3000',
    },
    body: JSON.stringify({
      model: 'scb10x/llama3.1-typhoon2-8b-instruct:free',
      messages: [
        {
          role: 'system',
          content: 'You are a sentiment analysis expert. Analyze the sentiment of the following text and respond ONLY with a JSON object containing "sentiment_label" (positive/neutral/negative) and "confidence" (0-1). Example: {"sentiment_label": "positive", "confidence": 0.85}',
        },
        {
          role: 'user',
          content: text,
        },
      ],
      temperature: 0.1,
      max_tokens: 100,
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenRouter API error: ${response.statusText}`);
  }

  const data = await response.json();
  const content = data.choices[0]?.message?.content || '{}';
  
  try {
    const parsed = JSON.parse(content);
    return {
      sentiment_label: parsed.sentiment_label || 'neutral',
      confidence: parsed.confidence || 0.5,
    };
  } catch {
    return { sentiment_label: 'neutral', confidence: 0.5 };
  }
}

export async function extractTopics(text: string): Promise<string[]> {
  const { apiKey, baseUrl } = getOpenRouterConfig();

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': process.env.VERCEL_URL || 'http://localhost:3000',
    },
    body: JSON.stringify({
      model: 'scb10x/llama3.1-typhoon2-8b-instruct:free',
      messages: [
        {
          role: 'system',
          content: 'Extract 3-5 key topics from the review. Return ONLY a JSON array of topics in English. Example: ["quality", "delivery", "price"]',
        },
        {
          role: 'user',
          content: text,
        },
      ],
      temperature: 0.3,
      max_tokens: 100,
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenRouter API error: ${response.statusText}`);
  }

  const data = await response.json();
  const content = data.choices[0]?.message?.content || '[]';
  
  try {
    return JSON.parse(content);
  } catch {
    return [];
  }
}

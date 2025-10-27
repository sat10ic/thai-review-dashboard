# Airtable Database Setup Guide

This guide will help you set up the Airtable database for the Thai Review Dashboard.

## Step 1: Create Airtable Account

1. Go to https://airtable.com/signup
2. Create a free account (free plan supports up to 1,200 records per base)

## Step 2: Create a New Base

1. Click "Add a base" → "Start from scratch"
2. Name it: **Thai Review Analytics**
3. Note your Base ID (found in the URL: `https://airtable.com/app{BASE_ID}/...`)

## Step 3: Create Tables

You need to create **4 tables** with the following schemas:

### Table 1: Products

| Field Name | Field Type | Notes |
|------------|-----------|-------|
| name | Single line text | Product name |
| platform | Single select | Options: konvy, shopee, lazada |
| url | URL | Product page URL |
| price | Number | Product price (optional) |
| image_url | URL | Product image URL |
| category | Single line text | Product category |
| total_reviews | Number | Total review count |
| avg_rating | Number | Average rating (0-5) |
| created_at | Date | Auto: Creation time |
| updated_at | Date | Last update time |

### Table 2: Reviews

| Field Name | Field Type | Notes |
|------------|-----------|-------|
| product_id | Link to Products | Link to Products table |
| source_id | Single line text | Platform identifier |
| source_review_id | Single line text | Unique review ID from source |
| rating | Number | Rating (1-5) |
| review_title | Single line text | Review title (optional) |
| review_text | Long text | Original Thai review text |
| review_text_translated | Long text | English translation |
| language_code | Single line text | Language code (default: 'th') |
| review_timestamp | Date | When review was posted |
| reviewer_name | Single line text | Reviewer's name |
| helpful_count | Number | Number of helpful votes |
| verified_purchase | Checkbox | Verified purchase indicator |
| sentiment_label | Single select | Options: positive, neutral, negative |
| sentiment_confidence | Number | Confidence score (0-1) |
| translation_status | Single select | Options: pending, processing, completed, failed |
| topics | Long text | JSON array of extracted topics |
| platform | Single select | Options: konvy, shopee, lazada |

### Table 3: ScrapingJobs

| Field Name | Field Type | Notes |
|------------|-----------|-------|
| product_name | Single line text | Product being scraped |
| platform | Single select | Options: konvy, shopee, lazada |
| url | URL | Product URL |
| status | Single select | Options: queued, processing, completed, failed |
| progress | Number | Progress percentage (0-100) |
| total_reviews | Number | Total reviews to scrape |
| scraped_reviews | Number | Reviews scraped so far |
| started_at | Date | Job start time |
| completed_at | Date | Job completion time |
| error_message | Long text | Error details if failed |

### Table 4: SearchHistory (Optional)

| Field Name | Field Type | Notes |
|------------|-----------|-------|
| query | Single line text | Search query |
| platform | Single select | Options: konvy, shopee, lazada |
| result_count | Number | Number of results |
| timestamp | Date | Search timestamp |
| user_id | Single line text | User identifier (optional) |

## Step 4: Get Your API Key

1. Go to https://airtable.com/account
2. Under "API" section, click "Generate API key"
3. Copy your API key (keep it secure!)

## Step 5: Set Environment Variables

Create a `.env` file in your project root:

```bash
# Airtable Configuration
AIRTABLE_API_KEY=your_api_key_here
AIRTABLE_BASE_ID=your_base_id_here

# OpenRouter Configuration (for Thai translation)
OPENROUTER_API_KEY=your_openrouter_key_here
```

## Step 6: Quick Setup Script

You can use the Airtable API to create tables programmatically. Here's a Node.js script:

```javascript
// setup-airtable.js
const fetch = require('node-fetch');

const AIRTABLE_API_KEY = 'your_key';
const AIRTABLE_BASE_ID = 'your_base_id';

async function setupTables() {
  const tables = [
    {
      name: 'Products',
      fields: [
        { name: 'name', type: 'singleLineText' },
        { name: 'platform', type: 'singleSelect', options: { choices: [{ name: 'konvy' }, { name: 'shopee' }, { name: 'lazada' }] } },
        { name: 'url', type: 'url' },
        { name: 'price', type: 'number', options: { precision: 2 } },
        { name: 'image_url', type: 'url' },
        { name: 'category', type: 'singleLineText' },
        { name: 'total_reviews', type: 'number' },
        { name: 'avg_rating', type: 'number', options: { precision: 2 } },
      ]
    },
    // ... Add other tables
  ];

  for (const table of tables) {
    await createTable(table);
  }
}

async function createTable(table) {
  const response = await fetch(
    `https://api.airtable.com/v0/meta/bases/${AIRTABLE_BASE_ID}/tables`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${AIRTABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(table),
    }
  );

  if (response.ok) {
    console.log(`✓ Created table: ${table.name}`);
  } else {
    console.error(`✗ Failed to create table: ${table.name}`);
  }
}

setupTables();
```

## Step 7: Test Connection

Once setup is complete, test your connection:

```bash
curl https://api.airtable.com/v0/$AIRTABLE_BASE_ID/Products \
  -H "Authorization: Bearer $AIRTABLE_API_KEY"
```

## Rate Limits

Free Airtable Plan:
- 5 requests per second per base
- 1,200 records per base
- For production, consider upgrading to Plus or Pro plan

## Security Notes

- Never commit your API keys to version control
- Use environment variables for all credentials
- Add `.env` to your `.gitignore` file
- For production, use Vercel's environment variables UI

## Next Steps

After setting up Airtable:
1. Get OpenRouter API key from https://openrouter.ai/keys
2. Deploy to Vercel: `vercel --prod`
3. Set environment variables in Vercel dashboard
4. Test scraping with a Konvy product URL

## Support

For Airtable API documentation:
- https://airtable.com/developers/web/api/introduction
- https://airtable.com/developers/web/api/create-records

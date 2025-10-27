// Airtable Configuration
// Set environment variables: AIRTABLE_API_KEY, AIRTABLE_BASE_ID

interface AirtableConfig {
  apiKey: string;
  baseId: string;
}

export function getAirtableConfig(): AirtableConfig {
  const apiKey = process.env.AIRTABLE_API_KEY;
  const baseId = process.env.AIRTABLE_BASE_ID;

  if (!apiKey || !baseId) {
    throw new Error('Airtable credentials not configured');
  }

  return { apiKey, baseId };
}

export async function fetchFromAirtable(
  tableName: string,
  params?: Record<string, any>
): Promise<any> {
  const { apiKey, baseId } = getAirtableConfig();
  
  const queryParams = new URLSearchParams(params).toString();
  const url = `https://api.airtable.com/v0/${baseId}/${tableName}${
    queryParams ? `?${queryParams}` : ''
  }`;

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Airtable API error: ${response.statusText}`);
  }

  return response.json();
}

export async function createInAirtable(
  tableName: string,
  fields: Record<string, any>
): Promise<any> {
  const { apiKey, baseId } = getAirtableConfig();

  const response = await fetch(
    `https://api.airtable.com/v0/${baseId}/${tableName}`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ fields }),
    }
  );

  if (!response.ok) {
    throw new Error(`Airtable API error: ${response.statusText}`);
  }

  return response.json();
}

export async function updateInAirtable(
  tableName: string,
  recordId: string,
  fields: Record<string, any>
): Promise<any> {
  const { apiKey, baseId } = getAirtableConfig();

  const response = await fetch(
    `https://api.airtable.com/v0/${baseId}/${tableName}/${recordId}`,
    {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ fields }),
    }
  );

  if (!response.ok) {
    throw new Error(`Airtable API error: ${response.statusText}`);
  }

  return response.json();
}

import { test, expect } from '@playwright/test';
import { APIRequestContext, PlaywrightTestArgs } from '@playwright/test';
import fs from 'fs/promises';

/**
 * Creates a new API context with the specified base URL.
 * @param playwright - The Playwright instance.
 * @returns A new APIRequestContext instance.
 */
export async function createApiContext(playwright: PlaywrightTestArgs['playwright']): Promise<APIRequestContext> {
  const baseURL =
    process.env.API_BASE_URL ||
    'https://restful-booker.herokuapp.com';

  return playwright.request.newContext({ baseURL });
}

/**
 * Sends a POST request to the specified endpoint with the given payload.
 * @param apiContext - The API context to use.
 * @param endpoint - The API endpoint.
 * @param payload - The request payload.
 * @returns The response from the API.
 */
export async function postRequest(apiContext: APIRequestContext, endpoint: string, payload: object) {
  const response = await apiContext.post(endpoint, { data: payload });
  return response;
}

/**
 * Validates that the response is successful and contains the expected properties.
 * @param response - The API response.
 * @param expectedProperties - The expected properties in the response body.
 */
export async function validateResponse(
  response: APIResponse,
  expectedProperties: Record<string, unknown>): Promise<void> {
  expect(response.ok()).toBeTruthy();

  const responseBody = await response.json();
  const booking = responseBody.booking;

  expect(booking).toBeDefined();

  for (const [key, value] of Object.entries(expectedProperties)) {
    console.log(
      `Validating ${key}:`,
      'Expected:', value,
      'Actual:', booking[key]
    );

    if (typeof value === 'number') {
      expect(booking[key]).toBe(value);
    } else {
      expect(booking[key]).toEqual(value);
    }
  }
}

// Helper function to replace placeholders in JSON

export async function loadDynamicData(filePath, replacements) {
  const fileContent = await fs.readFile(filePath, 'utf-8');
  let data = JSON.parse(fileContent);

  for (const [key, value] of Object.entries(replacements)) {
    const placeholder = `{{${key}}}`;

    function replaceValue(item) {
      if (typeof item === 'string' && item === placeholder) {
        return value;
      }

      if (Array.isArray(item)) {
        return item.map(replaceValue);
      }

      if (item !== null && typeof item === 'object') {
        return Object.fromEntries(
          Object.entries(item).map(([k, v]) => [
            k,
            replaceValue(v)
          ])
        );
      }

      return item;
    }

    data = replaceValue(data);
  }

  return data;
}

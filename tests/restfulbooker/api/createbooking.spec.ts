
import { test, expect } from '@playwright/test';
import {
  createApiContext,
  postRequest,
  validateResponse,
  loadDynamicData,
} from '../../../utils/restfulbooker/apiUtils';
import path from 'path';

function requiredEnv(name: string): string {
  const value = process.env[name];

  if (value === undefined || value.trim() === '') {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

test.describe('API Tests', () => {
  let apiContext: Awaited<ReturnType<typeof createApiContext>>;

  test.beforeAll(async ({ playwright }) => {
    apiContext = await createApiContext(playwright);
  });

  test.afterAll(async () => {
    await apiContext.dispose();
  });

  test('POST /booking with dynamic data', async () => {
    const totalPrice = Number(requiredEnv('TOTALPRICE'));

    if (!Number.isFinite(totalPrice) || totalPrice < 0) {
      throw new Error('TOTALPRICE must be a valid non-negative number.');
    }

    const depositPaid = requiredEnv('DEPOSITPAID');

    if (!['true', 'false'].includes(depositPaid)) {
      throw new Error('DEPOSITPAID must be either "true" or "false".');
    }

    const dynamicData = await loadDynamicData(
      path.resolve(
        __dirname,
        '../../../test-data/restfulbooker/bookingData.json'
      ),
      {
        firstname: requiredEnv('FIRSTNAME'),
        lastname: requiredEnv('LASTNAME'),
        totalprice: totalPrice,
        depositpaid: depositPaid === 'true',
        'check-in': requiredEnv('CHECKIN'),
        'check-out': requiredEnv('CHECKOUT'),
        additionalneeds: requiredEnv('ADDITIONALNEEDS'),
      }
    );

    const response = await postRequest(apiContext,'/booking',dynamicData);

    await validateResponse(response, dynamicData);
  });
});

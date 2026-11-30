const { test, expect } = require('@playwright/test');

const apiOrigin = 'http://localhost:3001';
const corsHeaders = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'GET, POST, OPTIONS',
  'access-control-allow-headers': 'Authorization, Content-Type',
};

async function installApiMocks(page, loginStatus = 200) {
  const calls = { savedCompanyName: null };

  await page.route(`${apiOrigin}/**`, async (route) => {
    const request = route.request();
    const url = new URL(request.url());

    if (request.method() === 'OPTIONS') {
      await route.fulfill({ status: 204, headers: corsHeaders });
      return;
    }

    if (url.pathname === '/user/login') {
      await route.fulfill({
        status: loginStatus,
        headers: { ...corsHeaders, 'content-type': 'application/json' },
        body: JSON.stringify({ status: loginStatus === 200 ? 'ok' : 'unauthorized' }),
      });
      return;
    }

    if (url.pathname === '/user/current' && request.method() === 'GET') {
      await route.fulfill({
        status: 200,
        headers: { ...corsHeaders, 'content-type': 'application/json' },
        body: JSON.stringify([{ name: 'Firma QA' }]),
      });
      return;
    }

    if (url.pathname === '/user/current' && request.method() === 'POST') {
      calls.savedCompanyName = new URLSearchParams(request.postData() || '').get('name');
      await route.fulfill({
        status: 200,
        headers: { ...corsHeaders, 'content-type': 'text/plain' },
        body: 'Success',
      });
      return;
    }

    if (url.pathname === '/meets/get' || url.pathname === '/modules/current') {
      await route.fulfill({
        status: 200,
        headers: { ...corsHeaders, 'content-type': 'application/json' },
        body: '[]',
      });
      return;
    }

    await route.fulfill({
      status: 404,
      headers: { ...corsHeaders, 'content-type': 'application/json' },
      body: JSON.stringify({ error: 'Unexpected API request' }),
    });
  });

  return calls;
}

async function addTestToken(page) {
  await page.context().addCookies([
    { name: 'token', value: 'e2e-test-token', url: 'http://localhost:3107/' },
  ]);
}

test.describe('demonstracyjne testy przeglądarkowe aplikacji', () => {
  test('logowanie otwiera pulpit, a zmiana nazwy firmy trafia do API', async ({ page }) => {
    const calls = await installApiMocks(page);
    await addTestToken(page);

    await page.goto('/');

    const companyName = page.locator('#Home .NameCompany input');
    await expect(companyName).toHaveValue('Firma QA');
    await companyName.fill('Firma Demo');
    await companyName.press('Enter');

    await expect(page.locator('.info_view')).toHaveText('Zmieniono nazwę');
    await expect.poll(() => calls.savedCompanyName).toBe('Firma Demo');
  });

  test('odrzucone logowanie pokazuje komunikat o braku uprawnień', async ({ page }) => {
    await installApiMocks(page, 401);

    await page.goto('/');

    await expect(page.locator('.NoAuth')).toContainText(
      'Nie masz uprawnień do przeglądania tej treści',
    );
  });

  test('nieznana ścieżka pokazuje stronę 404 po zalogowaniu', async ({ page }) => {
    await installApiMocks(page);
    await addTestToken(page);

    await page.goto('/nieistniejaca-strona');

    await expect(page.locator('#Error .code')).toHaveText('404');
    await expect(page.locator('#Error')).toContainText('Niestety nic tu nie ma');
  });
});

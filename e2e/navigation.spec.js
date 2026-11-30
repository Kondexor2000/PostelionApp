const { test, expect } = require('@playwright/test');

test.describe('demonstracyjne testy przeglądarkowe', () => {
  test('strona główna otwiera się po uruchomieniu aplikacji', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle('Postelion Studio');
    await expect(page.locator('#Home')).toBeVisible();
  });

  test('użytkownik może wrócić ze strony 404 na stronę główną', async ({ page }) => {
    await page.goto('/nieistniejaca-strona');

    await expect(page.locator('#Error .code')).toHaveText('404');
    await expect(page.locator('#Error')).toContainText('Niestety nic tu nie ma');

    await page.locator('#Error a').click();

    await expect(page).toHaveURL('http://127.0.0.1:3000/');
    await expect(page.locator('#Home')).toBeVisible();
  });
});

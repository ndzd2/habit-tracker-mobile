// @ts-check
const { test, expect } = require('@playwright/test');

// Prosty test E2E sprawdzający klikanie w zakładki dolnego paska.

test.describe('Bottom tab navigation', () => {
    test('can switch between Home, Habits, Stats, Settings', async ({ page }) => {
        await page.goto('/');

        // Home jako startowy ekran
        await expect(page.getByText('Habit Tracker')).toBeVisible();

        // Habits
        await page.getByText('Habits', { exact: true }).click();
        await expect(page.getByText('Twoje nawyki')).toBeVisible();

        // Stats
        await page.getByText('Stats', { exact: true }).click();
        await expect(page.getByText('Statystyki')).toBeVisible();

        // Settings
        await page.getByText('Settings', { exact: true }).click();
        await expect(page.getByText('Ustawienia')).toBeVisible();
    });
});

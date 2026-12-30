import { expect, test } from '@playwright/test';

test.describe('React Lab E2E', () => {
  test('navigates across all routes, searches offline, runs labs, persists progress/theme, and handles 404', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    const consoleErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'React Lab' })).toBeVisible();

    // Global search -> Error Lab scenario
    await page.getByRole('button', { name: /Open global search/i }).click();
    await page.getByPlaceholder(/Search concepts, hooks/i).fill('too many');
    await page.getByRole('button', { name: /Too many re-renders/i }).first().click();

    await expect(page).toHaveURL(/\/errors\/too-many-rerenders/);
    await expect(page.getByRole('heading', { name: 'Too many re-renders' })).toBeVisible();

    // Safe reproduce -> apply solution -> reset
    await page.getByRole('button', { name: /Reproduce Error Safely/i }).click();
    await expect(page.getByText(/Broken State Reproduced/i)).toBeVisible();
    await page.getByRole('button', { name: /Apply Solution/i }).click();
    await expect(page.getByText(/Solution Applied/i)).toBeVisible();
    await page.getByRole('button', { name: /^Reset$/i }).click();
    await expect(page.getByText(/Ready to Reproduce/i)).toBeVisible();

    // Direct URL refresh on nested lesson route + stepped explanation check
    await page.goto('/learn/1-introduction/jsx-and-tsx');
    await expect(page.getByRole('heading', { name: /JSX & TSX/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /What It Is \(In Simple Words\)/i })).toBeVisible();
    await page.getByRole('button', { name: /Next: Why It Matters/i }).click();
    await expect(page.getByRole('heading', { name: /^Why It Matters$/i })).toBeVisible();
    await page.getByRole('button', { name: /Next: How It Works Behind the Scenes/i }).click();
    await expect(page.getByRole('heading', { name: /How It Works Behind the Scenes/i })).toBeVisible();
    await page.reload();
    await expect(page.getByRole('heading', { name: /JSX & TSX/i })).toBeVisible();

    // Playground route + interactive state + reset
    await page.goto('/playground/state-playground');
    await expect(page.getByRole('heading', { name: 'State Playground' })).toBeVisible();
    await page.getByRole('button', { name: /Functional Updater \(\+3\)/i }).click();
    await expect(page.getByText(/React State: 3/i)).toBeVisible();
    await page.getByRole('button', { name: /^Reset$/i }).click();
    await expect(page.getByText(/React State: 0/i)).toBeVisible();

    // Syllabus, Architecture, Decisions, Technologies, Quiz, Bookmarks, Progress, Settings
    await page.goto('/syllabus');
    await expect(page.getByRole('heading', { name: /Complete 32-Module Syllabus/i })).toBeVisible();

    await page.goto('/architecture');
    await expect(page.getByRole('heading', { name: /Architecture & Performance Lab/i })).toBeVisible();

    await page.goto('/decisions');
    await expect(page.getByRole('heading', { name: /Rule-Based Decision Lab/i })).toBeVisible();

    await page.goto('/technologies');
    await expect(page.getByRole('heading', { name: /Technology Guide/i })).toBeVisible();

    await page.goto('/quiz');
    await expect(page.getByRole('heading', { name: /Assessment & Diagnostic Quiz Engine/i })).toBeVisible();

    await page.goto('/bookmarks');
    await expect(page.getByRole('heading', { name: /Saved Bookmarks/i })).toBeVisible();

    await page.goto('/progress');
    await expect(page.getByRole('heading', { name: /Learning Progress/i })).toBeVisible();

    await page.goto('/settings');
    await expect(page.getByRole('heading', { name: /Settings & Local Progress Backup/i })).toBeVisible();

    // Toggle theme and verify persistence after reload
    await page.getByRole('button', { name: /Switch to light theme/i }).click();
    await expect(page.locator('html')).not.toHaveClass(/dark/);
    await page.reload();
    await expect(page.locator('html')).not.toHaveClass(/dark/);

    // 404 route check
    await page.goto('/non-existent-route');
    await expect(page.getByRole('heading', { name: /Page Does Not Exist/i })).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('renders mobile and desktop viewports cleanly with zero horizontal overflow', async ({
    page,
  }) => {
    for (const route of ['/', '/syllabus', '/errors', '/architecture', '/quiz']) {
      await page.goto(route);
      await page.waitForLoadState('networkidle');
      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(hasOverflow, `Horizontal overflow on ${route}`).toBe(false);
    }
  });
});

import { expect, test } from '@playwright/test';
import { ALL_LESSONS, getLessonRoutePath } from '../../src/data/lessons';

test('animate a batch, move a portal and recover a failed child', async ({page}) => {
  const click = (name: string) => page.getByRole('button', {name, exact:true}).click();
  await page.goto('/playground/rendering-timeline');
  await click('Run 3 Batched Updates');
  await expect(page.getByRole('status')).toContainText('Live count3', {timeout: 8000});
  await click('Reset');
  await expect(page.getByRole('status')).toContainText('Live count0');
  await page.goto('/playground/portal-preview');
  await click('Through portal');
  await click('Open');
  await expect(page.getByText('Parent clicks · 1')).toBeVisible();
  await page.goto('/playground/boundary-recovery');
  await click('Break order panel');
  await expect(page.getByRole('alert')).toContainText('Order unavailable');
  await click('Sibling likes · 0');
  await click('Restore data and retry');
  await expect(page.getByText('Order #24 · Ready')).toBeVisible();
  await expect(page.getByText('Sibling likes · 1')).toBeVisible();
});

test('every lesson opens a playground within the viewport', async ({ page }) => {
  test.setTimeout(150000);
  const failures: string[] = [];
  for (const lesson of ALL_LESSONS) {
    await page.goto(getLessonRoutePath(lesson));
    await expect(page.locator('.lab-workbench'), lesson.id).toBeVisible();
    await expect(page.getByRole('link', { name: 'Open full lab' })).toHaveAttribute('href', '/playground/' + lesson.simulatorId);
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) {
      failures.push(lesson.id);
    }
  }
  expect(failures).toEqual([]);
});

test('switch between hook labs, run a scenario and reset', async ({page}) => {
  await page.goto('/learn/9-basic-hooks/hook-usestate-and-useeffect');
  await page.getByRole('group', {name:'Choose a playground'}).getByRole('button', { name: /useEffect/i }).click();
  await expect(page.getByRole('link', {name:'Open full lab'})).toHaveAttribute('href','/playground/hook-useeffect');
  await page.goto('/playground/deep-link');
  const run = page.getByRole('button', {name:'Run scenario'});
  await run.click();
  await expect(page.getByRole('status')).toContainText('404');
  await page.getByRole('button', {name:'SPA fallback'}).click();
  await run.click();
  await expect(page.getByRole('status')).toContainText('200');
  await page.getByRole('button', {name:'Reset', exact:true}).click();
  await expect(page.getByRole('status')).toContainText('Run to see');
});

import { expect, test } from '@playwright/test';

const libraryLesson = '/learn/29-technology-selection/choosing-libraries-by-requirements';

test('choose tools, read fixes and move between lessons', async ({ page }) => {
  await page.goto(libraryLesson);
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  const result = page.locator('.lab-workbench [role="status"]');
  await button('Interactive map').click();
  await expect(result).toContainText('React Leaflet');
  await button('Offline orders').click();
  await expect(result).toContainText('IndexedDB');
  await button('Interactive map').click();
  await expect(result).not.toContainText('React Leaflet');
  await button('Reset').click();
  await expect(result).toContainText('A simple shop page');
  await page.getByRole('link', {name:'Mistakes and fixes'}).click();
  const help = page.getByRole('region', {name:'Mistakes and fixes'});
  await expect(help).toBeInViewport();
  await expect(help.getByRole('heading')).toHaveCount(2);
  await help.getByText(/AI prompt · Compare options/).click();
  await expect(help.getByText(/My app needs/)).toBeVisible();
  await page.getByRole('combobox', {name:'Jump to lesson'}).selectOption({index:0});
  await expect(page.locator('h1')).toHaveText('React & React DOM');
  await page.getByRole('link', {name:'Next lesson', exact:true}).click();
  await expect(page).toHaveURL(/spa-and-declarative-ui$/);
  await page.getByRole('link', {name:'Previous lesson', exact:true}).click();
  await expect(page.locator('h1')).toHaveText('React & React DOM');
});

test('keep navigation in view while the page scrolls', async ({page, isMobile}) => {
  if (!isMobile) await page.setViewportSize({width:1280,height:650});
  for (const path of [libraryLesson, '/syllabus', '/playground', '/errors']) {
    await page.goto(path);
    await expect(page.locator('main h1').first()).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    if (isMobile) {
      await page.getByRole('button', {name:'Open navigation menu'}).click();
      await expect(page.locator('html')).toHaveCSS('overflow','hidden');
      const menu = page.getByLabel('Mobile navigation drawer');
      await expect(menu.getByText('Settings')).toBeInViewport();
      await page.keyboard.press('Escape');
      await expect(menu).toBeHidden();
      await expect(page.locator('html')).not.toHaveCSS('overflow','hidden');
    } else {
      const sidebar = page.locator('.app-sidebar');
      await expect(sidebar.getByText('Dashboard')).toBeInViewport();
      await expect(sidebar.getByText('Settings')).toBeInViewport();
      expect(await sidebar.locator('nav').evaluate(el => el.scrollHeight - el.clientHeight)).toBe(0);
    }
  }
});

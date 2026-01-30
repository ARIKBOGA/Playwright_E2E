import { test, expect } from '../../fixtures/testFixtures';
import { HomePage } from '../pages/homePage';

test.describe('UI - Home', () => {
  test('should open homepage and check header @smoke', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto('https://playwright.dev');
    const title = await home.title();
    expect(title.toLowerCase()).toContain('playwright');
    const headerText = await home.headerText();
    expect(headerText.length).toBeGreaterThan(0);
  });
});

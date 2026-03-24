const { test, expect } = require('@playwright/test');
const HomePage = require('../pages/HomePage');
const WallPaintingPage = require('../pages/WallPaintingPage');

test('Validate first wall painting', async ({ page }) => {
  const home = new HomePage(page);
  const wallPainting = new WallPaintingPage(page);

  await home.navigateToHome();
  await home.goToWallPaintings();

  await expect(wallPainting.firstPainting).toBeVisible();

  const title = await wallPainting.getFirstPaintingTitle();
  console.log("First Painting Title:", title);
  expect(title).not.toBeNull();
});


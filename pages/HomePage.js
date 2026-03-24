// HomePage.js
class HomePage {
  constructor(page) {
    this.page = page;
    this.wallPaintingMenu = page.locator('img[src*="Wall_Paintings_3436072b"]');
  }

  async navigateToHome() {
    await this.page.goto(process.env.BASE_URL || 'https://vaaree.com');
  }

  async goToWallPaintings() {
    await this.wallPaintingMenu.waitFor({ state: 'visible' });
    await this.wallPaintingMenu.click();
    await this.page.waitForLoadState('networkidle');
  }
}

module.exports = HomePage;

class WallPaintingPage {
  constructor(page) {
    this.page = page;
    // First product card
    this.firstPainting = page.locator('.product-card').first();
    // Title inside the product card
    this.paintingTitle = this.firstPainting.locator('h3');
  }

  async validateFirstPaintingVisible() {
    await this.firstPainting.waitFor({ state: 'visible' });
    return await this.firstPainting.isVisible();
  }

  async getFirstPaintingTitle() {
    return await this.paintingTitle.innerText();
  }
}

module.exports = WallPaintingPage;

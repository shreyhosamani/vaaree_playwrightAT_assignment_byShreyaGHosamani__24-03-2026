This repository contains end‑to‑end automated tests for the Vaaree e‑commerce platform, built with Playwright.
The suite validates key user journeys such as navigating to the Wall Paintings category and verifying product details.

 Highlights
- Page Object Model (POM) design for clean, maintainable code.
- Tests executed on Chromium (Google Chrome).
- Configurable baseURL for flexibility across environments.
- Rich reporting: HTML, screenshots, video, and traces.
- Ready for CI/CD integration with GitHub Actions or Azure DevOps.

PROJECT STRUCTURE
varee_playwright_test/
├── pages/
│   ├── HomePage.js          # Navigation and menu interactions
│   └── WallPaintingPage.js  # Product card validation
├── tests/
│   └── wallPainting.spec.js # Example test case
├── playwright.config.js     # Playwright configuration
└── README.md                # Project documentation

▶️ Running Tests
- Run all tests (headless by default):
npx playwright test

Generate and view the HTML report:
npx playwright show-report

Test Flow-
- Navigate to Vaaree home page.
- Click Wall Paintings menu image.
- Validate the first product card is visible.
- Log and assert the product title.
- Optionally, click the product to verify detail page.


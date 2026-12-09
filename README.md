# Playwright Test Automation – Learning Repo

![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)

Hands-on Playwright tests I'm writing while working through the Udemy course
**Complete Playwright course with TypeScript. API testing, Page Objects, Advanced features: Fully Updated 08/26** by **Artem Bondar**.

The course builds a test framework step by step against two practice web applications.
The base exercises follow the course; anything I built on my own is listed under
**What I Added Beyond the Course**.

> **Why this repo exists:** I'm a QA Analyst with ~5 years of manual, functional, regression,
> UAT and API testing experience in fintech and SaaS. I'm moving into UI automation with Playwright.

---

## Tech Stack
- **Playwright Test** (`@playwright/test`)
- **TypeScript**
- **Node.js** and npm
- **Docker** (containerized test runs) – *planned*
- **GitHub Actions** (CI) – *planned*

---

## Topics Covered

| Area | What's practiced |
|---|---|
| Setup & tooling | Fresh install, CLI, UI mode, VS Code extension, debugging, trace viewer |
| Test structure | `describe` blocks, hooks (`beforeEach`, `afterAll`), test organization |
| Locators | Locator syntax rules, user-facing locators, Playwright best practices |
| Assertions & waits | Generic vs. locator assertions, soft assertions, auto-waiting, timeouts |
| UI components | Inputs, radio buttons, checkboxes, lists/dropdowns, tooltips, dialogs, date pickers, web tables, iFrames, sliders, drag and drop |
| Page Object Model | Page Objects, a page manager, a recommended POM architecture |
| API testing | API requests, mocking, intercepting calls, API authentication, shared storage state |
| Advanced | Fixtures, global setup/teardown, parallel runs, tags, retries, visual testing, mobile emulation, reporters, environment variables, Docker |

---

## Project Structure

```
playwright-ui-testing/
├── tests/                       # Test specs
│   ├── first-test.spec.ts       # Locators and test structure
│   ├── auto-waiting.spec.ts     # Auto-waiting and timeouts
│   ├── ui-components.spec.ts    # Forms, lists, tables, date pickers, sliders
│   └── example.spec.ts          # Default Playwright scaffold
├── playwright.config.ts         # Playwright configuration (browsers, baseURL, reporters)
├── tsconfig.json                # TypeScript configuration
├── package.json
└── README.md
```
*(More folders, such as `page-objects/`, will be added as the course progresses.)*

---

## How to Run

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install

# Run all tests
npx playwright test

# Run on Chromium only
npx playwright test --project=chromium

# Run in UI mode
npx playwright test --ui

# Run a single spec in headed mode
npx playwright test tests/ui-components.spec.ts --headed

# Open the HTML report
npx playwright show-report
```

> **Note:** Tests run against the hosted practice app at
> [playground.bondaracademy.com](https://playground.bondaracademy.com/pages/iot-dashboard),
> so you don't need to set up anything locally.

---

## What I Added Beyond the Course

- [ ] GitHub Actions workflow that runs the suite on every push
- [ ] Extra negative and edge-case tests for forms
- [ ] Tests against a different practice site using the same POM pattern
- [ ] ...

---

## Progress

- [x] Setup and configuration
- [x] JavaScript fundamentals
- [x] Running and debugging tests (CLI, UI mode, extension)
- [x] Test structure and hooks
- [x] Locators and best practices
- [x] Assertions, auto-waiting and timeouts
- [ ] UI components
  - [x] Inputs, radio buttons, checkboxes
  - [x] Lists and dropdowns (native `<select>` and custom `nb-select`)
  - [x] Tooltips and dialog boxes
  - [x] Web tables (row lookup, inline edit, filtering)
  - [x] Date pickers (day in current month and dynamic future date)
  - [x] Sliders (attribute change and mouse drag)
  - [ ] iFrames
  - [ ] Drag and drop
- [ ] Page Object Model
- [ ] Working with APIs
- [ ] Advanced: fixtures, setup/teardown, parallel runs, tags, retries
- [ ] Advanced: visual testing, mobile emulation, reporters, env variables
- [ ] Running tests in Docker

---

## Credits
Course: **Complete Playwright course with TypeScript. API testing, Page Objects, Advanced features: Fully Updated 08/26** by **Artem Bondar** ([Bondar Academy](https://bondaracademy.com)) on Udemy.
Practice application: [Bondar Academy Playground](https://playground.bondaracademy.com/pages/iot-dashboard).
This repo contains only code I wrote while following along, plus my own additions. It does not
include the course's paid materials.

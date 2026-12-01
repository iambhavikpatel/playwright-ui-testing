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
- **Docker** (containerized test runs)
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
├── tests/                  # Test specs
├── playwright.config.ts    # Playwright configuration (browsers, baseURL, reporters)
├── tsconfig.json           # TypeScript configuration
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

# Run in UI mode
npx playwright test --ui

# Run a single spec in headed mode
npx playwright test tests/<file-name>.spec.ts --headed

# Open the HTML report
npx playwright show-report
```

> **Note:** Tests run against the hosted practice app at
> [playground.bondaracademy.com](https://playground.bondaracademy.com/pages/iot-dashboard),
> so you don't need to set up anything locally.

---

## What I Added Beyond the Course
*(Fill in as you go. This is the section hiring managers read.)*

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

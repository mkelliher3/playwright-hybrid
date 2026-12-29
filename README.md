# Playwright UI and API test framework

[![Playwright Tests](https://github.com/mkelliher3/playwright-hybrid/actions/workflows/playwright.yml/badge.svg)](https://github.com/mkelliher3/playwright-hybrid/actions/workflows/playwright.yml)

##What it tests
This Playwright test framework tests the UI flows (login, navigation, products), API endpoints (create account, verify login, delete account), and hybrid flows on the QA educational website, AutomationExercise.

##Tech stack
Playwright, TypeScript, dotenv, Faker, GitHub Actions.

##Architecture
| Layer | Folder | Responsibility |
|---|---|---|
| Tests | `tests/ui`, `tests/api`, `tests/hybrid` | Scenarios and assertions only |
| Page objects | `pages/` | Locators and user actions |
| API clients | `api/` | Requests and response parsing |
| Fixtures | `fixtures/` | Setup, teardown, dependency injection |
| Data | `data/` | User factories and generated test data |
| Config | `config/`, `playwright.config.ts` | Environment and project setup |

##Getting started
1. `git clone https://github.com/mkelliher3/playwright-hybrid.git`
2. `cd playwright-hybrid`
3. `npm ci`
4. `npx playwright install`
5. Copy `.env.example` to `.env` and fill in `USER_EMAIL` and `USER_PASSWORD`
6. Run the tests:
   | Command | What it runs |
   |---|---|
   | `npm test` | Everything |
   | `npm run test:api` | API suite only |
   | `npm run test:ui` | UI suite in Chromium |
   | `npm run test:all-browsers` | UI suite in Chromium, Firefox, and WebKit |
   | `npm run test:mobile` | UI suite in Chromium and Webkit on mobile screens |
   | `npm run report` | Opens the HTML report |

##Design Decisions
The Playwright framework follows a layered design: tests, page objects, API clients, fixtures, and data.

**Page objects** live in `pages/`. Each class represents one page or component, such as the login form or signup form. It holds the locators for that page's elements (buttons, fields, links, headings) and the user actions that use them, such as `login()`. Page objects contain no assertions.

**Assertions** live only in the tests. This keeps page objects reusable and makes a failure read as a broken expectation rather than a broken helper.

**API clients** live in `api/`. They wrap the endpoints, such as creating, verifying, and deleting accounts. They return the parsed response and leave the checking to the tests. This matters because the target site returns HTTP 200 even for logical failures, so tests assert on the response code and message in the response body.

**Tests** are split into three folders:

….\* `tests/ui` covers what users do in the browser, such as logging in. It includes positive, negative, and boundary cases.

….\* `tests/api` covers the server's behaviour directly, such as creating and deleting accounts. Assertions check the response code and message.

….\* `tests/hybrid` combines both. The API creates and removes test data, and the UI verifies the user-facing behaviour. This cuts runtime and flakiness, and it keeps each UI test independent of the others.

**Fixtures** in `fixtures/` create test data, such as a user account, for API, UI, and hybrid tests. They delete that data after each test, whether the test passes or fails. A data factory in `data/` generates a unique email for every run, so parallel workers never collide.

**Configuration** uses environment variables for the email, password, and base URL. Locally, copy `.env.example` to `.env` and fill in your own test account. `.env` is gitignored. In CI, the same values come from GitHub secrets and variables.

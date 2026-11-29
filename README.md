# Rodion — QA Engineer

**Manual QA · Web & Mobile Testing · API Testing · Test Automation**

QA Engineer with 5+ years of experience testing web and mobile applications in iGaming and FoodTech. My core expertise is hands-on manual testing, supported by practical UI and API automation. I focus on product risks, complex user journeys, and clear, reproducible defect reports.

- **Location:** Vietnam · Open to remote opportunities
- **Languages:** Russian · English (B2)
- **LinkedIn:** [Rodion Khoshabov](https://www.linkedin.com/in/rodion-khoshabov/)
- **Focus:** Manual QA, Web, Mobile, API, UI automation

---

## Technical stack

| Area | Tools and technologies |
|---|---|
| Manual QA & test design | Functional, regression, smoke, exploratory, cross-browser, responsive testing; checklists, test cases, test plans |
| UI automation | Python, Pytest, Playwright, TypeScript, Selenium, Cypress |
| Mobile testing | Android, iOS, Appium |
| API testing | Postman, Newman, REST API, curl |
| Data | SQL |
| CI/CD & reporting | GitLab CI/CD, GitHub Actions, Allure, JUnit |
| Test management & collaboration | Jira, Confluence, Qase, TestRail, YouTrack |
| Workflow | Git, bug reports, severity / priority analysis |

## Featured QA projects

### 1. Manual QA — Checklists & test documentation
[**XoPo6o/-qa-checklists**](https://github.com/XoPo6o/-qa-checklists)

Practical QA documentation and test artifacts:
- Checklists and structured test scenarios
- Bug reports with reproducible steps and expected/actual results
- Severity and priority assessment
- Test execution notes and release-oriented summaries

### 2. UI automation — Python, Pytest & Playwright
[**XoPo6o/PytestNeemo**](https://github.com/XoPo6o/PytestNeemo)

A browser automation project for the SauceDemo practice application:
- 8 UI scenarios covering login, cart, checkout, and logout
- Page Object Model with readable Allure steps and test labels
- Smoke and regression markers
- GitHub Actions CI with Chromium, JUnit results, and a generated Allure HTML report

[![Python UI Tests](https://github.com/XoPo6o/PytestNeemo/actions/workflows/tests.yml/badge.svg?branch=main)](https://github.com/XoPo6o/PytestNeemo/actions/workflows/tests.yml)

### 3. API testing — Postman & Newman
[**API Testing Collection**](api-testing/README.md)

A Postman collection against the JSONPlaceholder demo API:
- 7 requests covering GET, filtering, POST, PUT, PATCH, DELETE, and negative 404 handling
- 18 automated assertions, including response contract checks
- Newman execution in GitHub Actions
- JUnit report artifact

[![Postman API Tests](https://github.com/XoPo6o/qa-testing-portfolio/actions/workflows/api-tests.yml/badge.svg?branch=main)](https://github.com/XoPo6o/qa-testing-portfolio/actions/workflows/api-tests.yml)

### 4. UI automation — Yandex Passport
[**XoPo6o/YandexTest**](https://github.com/XoPo6o/YandexTest)

Python / Pytest / Playwright scenarios for authentication and account-recovery UI:
- Page Object Model
- Positive, negative, and recovery flows
- Locale, timezone, and browser-context configuration
- Account-specific test values are read from environment variables
- CI compiles the project and collects all 11 scenarios without contacting the live service

[![Python Static Checks](https://github.com/XoPo6o/YandexTest/actions/workflows/static-checks.yml/badge.svg?branch=master)](https://github.com/XoPo6o/YandexTest/actions/workflows/static-checks.yml)

### 5. Responsive UI automation — Python & Playwright
[**XoPo6o/YandexTestPw**](https://github.com/XoPo6o/YandexTestPw)

Responsive browser checks across mobile, tablet, and desktop viewports:
- Four viewport sizes from 320 × 568 to 1920 × 1080
- 15 collected test cases
- Reusable page objects and test fixtures
- CI compilation and test collection without live authentication

[![Responsive UI Static Checks](https://github.com/XoPo6o/YandexTestPw/actions/workflows/static-checks.yml/badge.svg?branch=main)](https://github.com/XoPo6o/YandexTestPw/actions/workflows/static-checks.yml)

### 6. UI automation — TypeScript & Playwright
[**TypeScript Playwright suite**](typescript-playwright/README.md)

Legacy e-commerce UI scenarios, now protected by explicit sandbox configuration:
- Per-test authentication; no shared global login state
- No production URL or credentials in the default configuration
- Browser execution requires a dedicated sandbox and explicit opt-in
- Static CI discovers 6 browser-project test instances without running the live flow

[![TypeScript Playwright Static Checks](https://github.com/XoPo6o/qa-testing-portfolio/actions/workflows/typescript-static.yml/badge.svg?branch=main)](https://github.com/XoPo6o/qa-testing-portfolio/actions/workflows/typescript-static.yml)

The suite still needs stronger cart/payment assertions and a verified run against an authorized sandbox. It is not presented as a passing browser regression suite.

---

## How I approach testing

- Clarify requirements, user flows, boundaries, and risks before writing tests.
- Choose test coverage based on impact and likelihood, not just the number of test cases.
- Verify positive, negative, boundary, and error-handling scenarios.
- Keep automated tests independent, readable, and maintainable.
- Make defects actionable with clear reproduction steps and supporting evidence.
- Report only test results that were actually executed and verified.

## Current portfolio improvements

- [x] Publish a professional portfolio landing page.
- [x] Add reproducible Python UI test setup and GitHub Actions CI to PytestNeemo.
- [x] Validate the SauceDemo UI suite in Chromium (8 passed).
- [x] Generate Allure HTML and JUnit report artifacts in CI.
- [x] Add a Postman API collection and Newman CI (7 requests, 18 assertions).
- [x] Move YandexTest account data out of the current source files.
- [x] Add safe static checks and collect all 11 YandexTest scenarios in CI.
- [x] Document YandexTestPw and collect all 15 responsive UI scenarios in CI.
- [x] Add a sandbox gate and static test discovery for the TypeScript Playwright suite.
- [ ] Review and, if necessary, purge historical commits containing previous test identifiers.
- [ ] Strengthen TypeScript cart/payment assertions and run against an authorized sandbox.
- [ ] Expand API testing examples beyond the demo API.

> **Quality note:** Test results are reported only after an actual run. Live third-party authentication and production order/payment flows are not run automatically without a dedicated, authorized test environment.

---

## More

- [GitHub repositories](https://github.com/XoPo6o?tab=repositories)
- [QA documentation](https://github.com/XoPo6o/-qa-checklists)
- [Automation portfolio](https://github.com/XoPo6o/qa-testing-portfolio)

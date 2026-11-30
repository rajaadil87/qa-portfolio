# QA Portfolio – Raja Muhammad Adil

ISTQB Certified Tester (CTFL) | QA Engineer | Manual & Automation Testing | Birmingham, UK

[LinkedIn](https://www.linkedin.com/in/raja-muhammad-adil-519227341)

This repository shows how I plan, design, execute and report software testing. It uses a public demo application and sample scenarios, never client or employer data.

## What's inside

| Folder | Contents |
| --- | --- |
| [test-plan](test-plan/) | A test plan for an e-commerce web app (scope, approach, risks, entry/exit criteria) |
| [test-cases](test-cases/) | Login and checkout test cases using boundary value analysis and equivalence partitioning, with a traceability matrix |
| [bug-reports](bug-reports/) | Sample defect reports with steps, expected vs actual, severity and priority |
| [cypress](cypress/) | Cypress (JavaScript) UI tests against the public demo shop saucedemo.com |

## Skills shown

- Test planning and test strategy across the SDLC and STLC
- Test design: boundary value analysis, equivalence partitioning, error guessing
- Functional, regression, smoke, sanity, cross-browser and UAT testing
- Clear, reproducible bug reporting (Jira style)
- UI automation with Cypress; also experienced with Selenium, Appium and JMeter
- Agile/Scrum ways of working

## About me

- 2+ years in software QA, including testing large-scale taxation systems and web and mobile apps for remote teams
- 10+ years in finance and accounts, so I understand the business rules behind FinTech, payments and tax software
- MSc Computer Science & AI, Ulster University (2026)
- Open to QA Tester, Test Analyst and QA Engineer roles in Birmingham, hybrid or remote across the UK

## Run the Cypress tests

    npm install
    npx cypress open    # interactive
    npx cypress run     # headless

## Featured project: UI QA Agent (private)

An AI-assisted front-end testing tool I built. It compares a live web page with its Figma or Adobe XD design and automatically tests it, then produces an HTML report and ready-to-import manual test cases.

- **Design vs page:** pixel diff plus layer-by-layer checks of alignment, colours, fonts, sizes and text (spelling)
- **Clicks and links:** covered or unlabelled buttons, small click targets, dead and broken links, broken images
- **Forms:** required fields, boundary value analysis, email/phone/postcode regex, requirement rules
- **Security:** password masking and weak-password checks, GET/HTTP password forms, basic XSS
- **Accessibility:** WCAG 2.1 AA scan
- **AI review:** Claude reviews the screenshots and writes developer-ready bug reports

Built with Node.js, Playwright, pixelmatch, axe-core and the Claude API. On its demo page it finds all 7 planted bugs.

**The source code is private.** For a live demo, a licence or collaboration, [contact me on LinkedIn](https://www.linkedin.com/in/raja-muhammad-adil-519227341).

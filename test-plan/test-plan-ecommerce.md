# Test Plan – E-commerce Web Application (Sample)

| Item | Detail |
| --- | --- |
| Application | Online shop (login, product catalogue, basket, checkout) |
| Prepared by | Raja Muhammad Adil |
| Test level | System and acceptance testing |
| Approach | Risk-based; manual testing plus automated regression (Cypress) |

## 1. Objective
Confirm that a customer can log in, browse products, add items to the basket and complete checkout correctly on supported browsers, and that errors are handled clearly.

## 2. Scope
**In scope:** login, product listing and sorting, basket, checkout (customer details, order summary, confirmation), logout, cross-browser checks.

**Out of scope:** payment gateway internals, load testing, security penetration testing.

## 3. Test approach
- **Smoke test** on every new build: login, add to basket, checkout.
- **Functional testing** of each feature using the test cases in `test-cases/`.
- **Test design techniques:** boundary value analysis (quantities, field lengths), equivalence partitioning (valid and invalid users), decision tables (discount rules).
- **Regression:** automated Cypress suite run on each release.
- **Exploratory sessions:** 60-minute charters on checkout and error handling.
- **Cross-browser:** Chrome, Edge, Firefox, Safari (desktop and mobile widths).

## 4. Risks and mitigation
| Risk | Impact | Mitigation |
| --- | --- | --- |
| Wrong order totals or tax | High | Boundary tests on prices and quantities; compare with a manual calculation |
| Checkout blocked on one browser | High | Cross-browser runs before each release |
| Unclear error messages | Medium | Negative test cases for every required field |
| Late requirement changes | Medium | Requirements review and traceability (RTM) each sprint |

## 5. Entry criteria
- Build deployed to the test environment and smoke test passed
- Requirements and acceptance criteria reviewed
- Test data and test accounts available

## 6. Exit criteria
- 100% of planned high-priority test cases executed
- No open Critical or High severity defects
- Regression suite passing; known Medium/Low defects agreed with the product owner

## 7. Deliverables
Test plan, test cases, defect reports, daily status update, test summary report.

## 8. Defect severity guide
| Severity | Meaning |
| --- | --- |
| Critical | Blocks a core flow (cannot log in or check out), no workaround |
| High | Major function wrong (for example a wrong total); workaround is hard |
| Medium | Function works with a workaround, or a clear UI fault |
| Low | Cosmetic issue or typo |

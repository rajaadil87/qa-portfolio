# Sample Bug Reports

These are example reports written to show my defect-reporting style. They do not describe real client systems.

## BUG-001 – [Checkout][iOS Safari] Continue button hidden behind keyboard; order cannot be completed

| Field | Value |
| --- | --- |
| Reported by | Raja Muhammad Adil |
| Environment | iPhone 13, iOS 17.5, Safari; build 2.4.1 (sample) |
| Severity | High – blocks purchase on iOS |
| Priority | High – affects all iPhone customers |
| Reproducible | 5 out of 5 attempts |
| Status | New |

**Steps to reproduce**
1. Open the shop on an iPhone in Safari and log in.
2. Add any item to the basket and open Checkout.
3. Tap the Postal Code field so the keyboard opens.
4. Try to tap the Continue button.

**Expected result:** the button stays visible above the keyboard, or the page scrolls so the button can be tapped.

**Actual result:** the keyboard covers the button. Closing the keyboard also clears the Postal Code field, so the customer cannot continue.

**Attachments:** screen recording of steps 1–4; Safari console log (no errors shown).

**Notes:** not reproducible on Chrome for Android or desktop browsers. Suggested area to check: viewport height handling when the on-screen keyboard opens.

---

## BUG-002 – [Checkout] Order total is 1p higher than expected for some baskets

| Field | Value |
| --- | --- |
| Severity | High – wrong amount charged |
| Priority | High |
| Found by | Boundary value analysis on item prices |

**Steps:** add two items priced £9.99 and £15.99, then open the checkout overview.

**Expected:** tax and total match a manual calculation to 2 decimal places.

**Actual:** the total is £0.01 higher than the manual calculation (floating-point rounding).

**Why it matters:** in FinTech, payments or tax software, a 1p error repeated over thousands of orders becomes an audit and compliance issue.

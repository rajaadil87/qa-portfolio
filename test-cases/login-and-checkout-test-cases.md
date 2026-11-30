# Test Cases – Login and Checkout (Sample)

Application under test: the public demo shop https://www.saucedemo.com

Techniques: equivalence partitioning (EP), boundary value analysis (BVA), error guessing (EG).

| ID | Title | Preconditions | Steps | Test data | Expected result | Technique | Priority |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TC-01 | Login with valid user | On login page | 1. Enter username 2. Enter password 3. Click Login | standard_user + demo password | Products page is shown | EP (valid) | High |
| TC-02 | Login with locked-out user | On login page | Same as TC-01 | locked_out_user | Error says the user is locked out; stays on login page | EP (invalid) | High |
| TC-03 | Login with empty username | On login page | Leave username empty, click Login | – | Error: Username is required | EG | Medium |
| TC-04 | Login with wrong password | On login page | Valid username, wrong password | standard_user / wrong123 | Error: username and password do not match | EP (invalid) | High |
| TC-05 | Add one item to basket | Logged in | Click "Add to cart" on one product | Any product | Basket badge shows 1 | EP | High |
| TC-06 | Remove item from basket | 1 item in basket | Click "Remove" | – | Basket badge disappears | EP | Medium |
| TC-07 | Checkout with valid details | 1+ items in basket | Basket → Checkout → first name, last name, postcode → Continue → Finish | Raja / Adil / B29 5DE | "Thank you for your order!" is shown | EP | High |
| TC-08 | Checkout with empty first name | On checkout step one | Leave first name empty → Continue | – | Error: First Name is required | EG | High |
| TC-09 | Checkout with empty postcode | On checkout step one | Leave postcode empty → Continue | – | Error: Postal Code is required | EG | Medium |
| TC-10 | Order total = item total + tax | 2 items in basket | Go to checkout overview | 2 products | Item total + tax = Total, to 2 decimal places | BVA / calculation | High |
| TC-11 | Sort products by price (low to high) | Logged in | Choose "Price (low to high)" | – | Prices appear in ascending order | EP | Medium |
| TC-12 | Logout | Logged in | Menu → Logout | – | Returns to login page; Back button does not reopen products | EG | Medium |

## Traceability (RTM extract)

| Requirement | Test cases |
| --- | --- |
| R1 Only valid users can log in | TC-01 to TC-04 |
| R2 Customers can manage a basket | TC-05, TC-06 |
| R3 Checkout requires customer details | TC-07 to TC-09 |
| R4 Totals are calculated correctly | TC-10 |
| R5 Products can be sorted | TC-11 |
| R6 Users can log out securely | TC-12 |

// Cypress UI tests for the public demo shop https://www.saucedemo.com
// Author: Raja Muhammad Adil
// The demo site publishes its practice usernames and password on its own login page.

const PASSWORD = 'secret_sauce'; // public practice password shown on saucedemo.com

const login = (username) => {
  cy.visit('/');
  cy.get('#user-name').type(username);
  cy.get('#password').type(PASSWORD);
  cy.get('#login-button').click();
};

describe('Login', () => {
  it('TC-01: logs in with a valid user', () => {
    login('standard_user');
    cy.url().should('include', '/inventory.html');
  });

  it('TC-02: blocks a locked-out user', () => {
    login('locked_out_user');
    cy.get('[data-test="error"]').should('contain', 'locked out');
  });

  it('TC-03: requires a username', () => {
    cy.visit('/');
    cy.get('#login-button').click();
    cy.get('[data-test="error"]').should('contain', 'Username is required');
  });
});

describe('Checkout', () => {
  beforeEach(() => {
    login('standard_user');
    cy.get('[data-test^="add-to-cart"]').first().click();
    cy.get('.shopping_cart_badge').should('have.text', '1');
    cy.get('.shopping_cart_link').click();
    cy.get('[data-test="checkout"]').click();
  });

  it('TC-07: completes an order with valid details', () => {
    cy.get('[data-test="firstName"]').type('Raja');
    cy.get('[data-test="lastName"]').type('Adil');
    cy.get('[data-test="postalCode"]').type('B29 5DE');
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="finish"]').click();
    cy.contains('Thank you for your order!').should('be.visible');
  });

  it('TC-08: requires a first name', () => {
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="error"]').should('contain', 'First Name is required');
  });
});

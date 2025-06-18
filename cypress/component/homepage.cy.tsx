// <reference types="cypress" />


// Test de la page d'accueil qui doivent etre reussi
describe('Home', () => {
    it('should display the home page', () => {
        cy.visit('/');
        cy.get('h1').should('contain', 'Ici, on se défie!');
    });
    it('Should navigate to Mario Odyssey game page', () => {
        cy.visit('/');
        cy.get('a[href="/jeux/super-mario-osyssey"]').click();
        cy.url().should('include', '/jeux/super-mario-osyssey');
        cy.contains('Super Mario Odyssey').should('be.visible');
    });
    it('Should navigate to the Mario osyssey challenge page : Mario Speedrun Metro Kingdom', () => {
        cy.visit('/');
        cy.get('a[href="/challenges/1"]').click();
        cy.url().should('include', '/challenges/1');
        cy.contains('Mario Speedrun Metro Kingdom').should('be.visible');
    });
    it('Should navigate to the challenges page', () => {
        cy.visit('/');
        cy.get('a[href="/challenges"]').click();
        cy.url().should('include', '/challenges');
        cy.contains('Listes des défis').should('be.visible');
    });
    it('Should navigate to the games page', () => {
        cy.visit('/');
        cy.get('a[href="/jeux"]').click();
        cy.url().should('include', '/jeux');
        cy.contains('Listes des jeux').should('be.visible');
    });
    describe('Home', () => {
    it('should display 404', () => {
        cy.visit('/home');
        cy.get('h1').should('contain', '404');
    });
});
});

// Test de la page d'accueil qui doivent echouer
//todo

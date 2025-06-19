describe('Signup + Activation + Login Flow', () => {
  const random = Math.floor(Math.random() * 100000);
  //il faut remplacer l'email par un email valide
  const email = ``;
  const username = `TestUser${random}`;
  const password = 'Qwerty123!';

  it('should signup successfully', () => {
    // On visite la page d'inscription
    cy.visit('http://localhost:5173/inscription');

    // On rempli le formulaire
    cy.get('input[name="lastname"]').type('Doe');
    cy.get('input[name="firstname"]').type('John');
    cy.get('input[name="username"]').type(username);
    cy.get('input[name="email"]').type(email);
    cy.get('input[name="password"]').type(password);
    cy.get('input[name="passwordConfirm"]').type(password);

    // On soumet le formulaire
    cy.get('button[type="submit"]').click();

    // On vérifie que l'inscription est réussie
    cy.contains(`Inscription réussie : ${email}`, { timeout: 10000 }).should('exist');
  });

  it('should activate account using the activation email link', () => {
    cy.log('Fetching activation link from backend');

    // On récupère l'URL d'activation
    cy.request({
      method: 'GET',
      url: 'http://localhost:3000/test/lastActivationUrl',
      headers: {
        'x-test-secret': 'secret',
      },
      timeout: 10000, 
    }).then((response) => {
      expect(response.status).to.eq(200);
      const activationUrl = response.body.url;

      // On active le compte
      cy.request(activationUrl).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.message).to.include('activé'); 
      });
    });
  });

  it('should login successfully and redirect to profile', () => {
    // On visite la page de connexion
    cy.visit('http://localhost:5173/se-connecter');

    // On rempli le formulaire
    cy.get('input[name="email"]').type(email);
    cy.get('input[name="password"]').type(password);

    // On soumet le formulaire
    cy.get('button[type="submit"]').click();

    // On vérifie que la redirection est effectuée
    cy.url({ timeout: 10000 }).should('include', '/profile');
  });
});

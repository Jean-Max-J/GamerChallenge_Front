# GamerChallenges

## Mise en place et utilisation du backend

### Utilisation sans docker

```bash
npm install
npm run dev
```

### Utilisation avec docker

```bash
npm run docker:dev-build
npm run docker:dev
```

### Utilisation de cypress

Pour ouvrir cypress via le navigateur
Pour tester l'authentification, il faut remplacer l'email dans le fichier auth.cy.ts par un email valide et set
le docker compose du backend avec la variable ENABLE_TEST_ROUTE à true et TEST_SECRET à secret.

```bash
npm run cypress:open
```

Pour lancer cypress via le terminal

```bash
npm run cypress:run
```

### Avant de push

```bash
npm run lint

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
Pour tester l'authentification, il faut remplacer l'email dans le fichier auth.cy.ts par un email valide.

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

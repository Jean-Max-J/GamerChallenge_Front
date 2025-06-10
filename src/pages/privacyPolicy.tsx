export default function PrivacyPolicy() {
  const style = {
    flex: 'my-2 flex flex-col',
  };
  return (
    <div className="w-[50%] m-auto bg-[image:var(--tb-gradient)] p-5 h-full">
      <p className="my-5">
        Politique de Confidentialité - GamerChallenges - Vos données sont plus précieuses que vos
        skins légendaires
      </p>

      <p className="my-5">
        <em className={style.flex}>🎯 Ce qu'on collecte</em>
        Pseudo/Gamertag (votre identité légendaire) • Email (pour les notifs épiques) • Stats de jeu
        (K/D, winrate, etc.) • Historique des défis • Temps de jeu • Adresse IP (anti-triche) •
        Messages/chats (modération toxicité)
      </p>

      <p className="my-5">
        <em className={style.flex}>🛡️ Pourquoi on le fait</em>
        Matchmaking intelligent • Système de classement • Support technique • Recommandations de
        jeux • Notifications de défis • Anti-triche • Amélioration du service
      </p>

      <p className="my-5">
        <em className={style.flex}>🍪 Cookies utilisés</em>
        <strong>Essentiels :</strong> Session, sécurité, panier <br />
        <strong>Analytics :</strong> Google Analytics, Hotjar (désactivables) <br />
        <strong>Personnalisation :</strong> Thème, langue, préférences <br />
        <strong>Publicité :</strong> Ads gaming (refusables complètement)
      </p>

      <p className="my-5">
        <em className={style.flex}>🤝 Partage des données</em>
        <strong>❌ JAMAIS :</strong> Vente à des tiers, partage sans consentement <br />
        <strong>✅ UNIQUEMENT :</strong> Prestataires sous contrat (hébergement, analytics),
        obligations légales, fonctionnalités publiques (classements)
      </p>

      <p className="my-5">
        <em className={style.flex}>🔒 Sécurité</em>
        Chiffrement SSL/TLS • Hashage des mots de passe • Firewall anti-DDoS • Audits de sécurité •
        Sauvegarde chiffrée • Accès restreint équipe
      </p>

      <p className="my-5">
        <em className={style.flex}>⏱️ Conservation</em>
        <strong>Compte actif :</strong> Profil (tant que compte existe), Stats (5 ans), Messages (2
        ans) <br />
        <strong>Compte supprimé :</strong> Suppression complète sous 30 jours <br />
        <strong>Purge auto :</strong> Sessions expirées, logs anciens, comptes inactifs (2 ans)
      </p>

      <p className="my-5">
        <em className={style.flex}>🎛️ Vos droits RGPD</em>
        <strong>Accès :</strong> Télécharger toutes vos données <br />
        <strong>Rectification :</strong> Corriger infos erronées <br />
        <strong>Effacement :</strong> Supprimer compte définitivement <br />
        <strong>Portabilité :</strong> Export JSON/CSV <br />
        <strong>Opposition :</strong> Refuser certains traitements
      </p>

      <p className="my-5">
        <em className={style.flex}>👶 Protection mineurs</em>
        13 ans minimum • Accord parental requis • Données minimales • Pas de profilage marketing •
        Modération renforcée • Contrôle parental disponible
      </p>

      <p className="my-5">
        <em className={style.flex}>🎮 Spécificités gaming</em>
        <strong>Tournois :</strong> Conservation 5 ans • <strong>Records :</strong> Conservation
        permanente •<strong>Streaming :</strong> Accord de diffusion •{' '}
        <strong>Anti-cheat IA :</strong> Analyse comportementale anonymisée
      </p>

      <p className="my-5">
        <em className={style.flex}>📞 Contact DPO</em>
        📧 dpo@gamechallenge-pro.fr <br />
        📧 privacy@gamechallenge-pro.fr <br />
        📞 01.42.42.42.43 <br />
        <strong>CNIL :</strong> www.cnil.fr (si pas satisfait de nos réponses)
      </p>

      <p className="my-5">
        <strong>Dernière mise à jour :</strong> 10 juin 2025 •<strong>Modifications :</strong>{' '}
        Notification 30 jours avant •<strong>Base légale :</strong> Contrat, obligations légales,
        intérêts légitimes, consentement
      </p>

      <p className="my-5">
        GamerChallenges - "Your Privacy, Our Priority" <br />
        <em>Politique rédigée avec ❤️ par des gamers, pour des gamers</em>
      </p>
    </div>
  );
}

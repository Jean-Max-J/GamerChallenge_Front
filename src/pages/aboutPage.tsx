import v from '../assets/v.webp';

export default function AboutPage() {
  return (
    <div className="w-[50%] m-auto bg-[image:var(--tb-gradient)] p-5 h-full">
      <p className="my-5">
        À Propos - GamerChallenges - La plateforme où naissent les légendes gaming
      </p>
      <p className="my-5">
        <em className="my-2 text">🎮 Notre Mission</em>
        <br />
        GamerChallenges est né d'une passion commune : créer la plateforme ultime de défis gaming !
        Notre objectif ? Transformer chaque session de jeu en opportunité d'exploits épiques et de
        moments de gloire partagés avec une communauté de passionnés.
      </p>
      <p className="my-5">
        <em className="my-2 text">🚀 Le Concept</em>
        <br />
        <strong>Défie • Joue • Prouve • Gagne</strong> <br />
        Une application web interactive où les gamers peuvent créer des défis sur leurs jeux
        préférés, relever ceux des autres, partager leurs vidéos d'exploits et gravir les
        classements. Compétition amicale, gamification et communauté dynamique au programme !
      </p>
      <p className="my-5">
        <em className="my-2 text">⚡ Comment ça marche</em>
        <br />
        <strong>1. Inscription :</strong> Créez votre profil de gamer légendaire <br />
        <strong>2. Connexion :</strong> Liez vos comptes de jeux (APIs intégrées) <br />
        <strong>3. Défis :</strong> Créez ou acceptez des challenges épiques <br />
        <strong>4. Validation :</strong> Partagez vos preuves vidéo <br />
        <strong>5. Gloire :</strong> Gagnez des points et dominez les classements !
      </p>
      <p className="my-5">
        <em className="my-2 text">🎯 Public Cible</em>
        <br />
        <strong>Gamers occasionnels :</strong> Qui veulent pimenter leurs sessions <br />
        <strong>Joueurs confirmés :</strong> Cherchant de nouveaux challenges <br />
        <strong>Streamers/Créateurs :</strong> Pour du contenu original <br />
        <strong>Communautés gaming :</strong> Organisant des événements
      </p>
      <p className="my-5">
        <em className="my-2 text">🌟 Fonctionnalités Principales</em>
        <br />
        <strong>Défis Variés :</strong> Speedrun, high score, tricks, créativité <br />
        <strong>Validation Communautaire :</strong> Système de votes et modération <br />
        <strong>Classements Multi-niveaux :</strong> Global, par jeu, par catégorie <br />
        <strong>Partage Vidéo :</strong> Upload et streaming de vos exploits <br />
        <strong>Système de Points :</strong> Gamification complète <br />
        <strong>Interface Admin :</strong> Modération et gestion avancée
      </p>
      <p className="my-5">
        <em className="my-2 text">💪 Nos Valeurs</em>
        <br />
        <strong>Fair-Play :</strong> Compétition saine et respectueuse <br />
        <strong>Innovation :</strong> Toujours à la pointe de la tech gaming <br />
        <strong>Communauté :</strong> Plateforme créée par et pour les gamers <br />
        <strong>Accessibilité :</strong> Ouverte à tous les niveaux de jeu <br />
        <strong>Transparence :</strong> Modération claire et équitable
      </p>
      <p className="my-5">
        <em className="my-2 text">🎊 Rejoignez l'Aventure</em>
        <br />
        Que vous soyez un casual gamer cherchant du fun ou un pro en quête de nouveaux défis,
        GamerChallenges est votre terrain de jeu ! Créez des moments épiques, partagez vos exploits,
        et devenez une légende de la communauté gaming.
      </p>
      <p className="my-5">
        <em className="my-2 text">📞 Contact</em>
        <br />
        📧 team@gamerchallenges.fr <br />
        📧 feedback@gamerchallenges.fr <br />
        🎮 Discord : GamerChallenges Official <br />
        📱 Twitter : @GamerChallenges <br />
        📺 Twitch : GamerChallengesTV
      </p>
      <p className="my-5">
        GamerChallenges - "Where Legends Are Born" <br />
        <br />
        <em>
          Une plateforme développée avec passion par une équipe de gamers, pour des gamers.
          Rejoignez-nous et écrivez votre légende !
        </em>
      </p>
      <p className="my-5">
        <strong>Version actuelle :</strong> Beta 1.0 • <strong>Lancé :</strong> Juin 2025 •
      </p>
      <p className=" flex flex-row gap-12">
        <strong>Utilisateurs :</strong> OVER NINE THOUSAAAAND ! <img src={v} className="w-50" />
      </p>
    </div>
  );
}

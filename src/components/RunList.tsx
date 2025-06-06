import CardGame from './CardGame';
import games from '../data/games';

export default function RunList() {
  return (
    <>
      <div className="font-heading text-gray-50 text-xl pl-4">Derniers run réalisés</div>
      <div className="flex flex-col p-4 gap-4 bg-gradient-to-t from-primary to-secondary text-gray-50">
        {games.map((game) => (
          <CardGame
            title={game.title}
            defi={game.defi}
            rating={game.rating}
            pseudo={game.pseudo}
            videolink={game.videolink}
            image={game.image}
            avatar={game.avatar}
          />
        ))}
      </div>
    </>
  );
}

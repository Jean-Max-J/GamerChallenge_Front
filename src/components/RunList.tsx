import CardGame from './CardGame';
import games from '../data/games';

export default function RunList() {
  return (
    <>
      <div className="font-[Racing Sans One]">Derniers run réalisés</div>
      <div className="flex flex-col p-4 gap-4">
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

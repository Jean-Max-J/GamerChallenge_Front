import CardDefi from './CardDefi';
import games from '../data/games';

export default function RunList() {
  return (
    <div>
      <div className="font-heading text-gray-50 text-xl pl-4 bg-[#1E0947] mt-4">Derniers run réalisés</div>
      <div className="flex flex-col p-4 gap-4 bg-gradient-to-t from-primary to-secondary text-gray-50">
        {games.slice(0, 10).map((game) => (
          <CardDefi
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
      </div>

  );
}

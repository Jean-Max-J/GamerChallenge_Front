import CardGame from './CardGame';
import games from '../../data/games';

export default function GameList() {
    return (
         
         <div>
        <div className="font-heading text-gray-50 text-xl pl-4 bg-[#1E0947]">Les jeux les plus populaires</div>
        <div className="flex flex-col p-4 gap-4 bg-gradient-to-t from-primary to-secondary text-gray-50">
        {games.slice(0, 10).map((game) => (
            <CardGame
                key={game.title}
                title={game.title}
                image={game.image} slug={''}            />
        ))}
      </div>
    </div>
  );
}

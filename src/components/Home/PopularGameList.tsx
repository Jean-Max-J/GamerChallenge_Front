import CardGame from '../GameList/CardGame';
import { useQuery } from '@tanstack/react-query';
import { getAllGames } from '../../services/games.service';
import QueryStatusDisplay from '../QueryStatusDisplay';

export default function GameList() {

  const {
    data: games = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ['games'],
    queryFn: getAllGames,
  });


  if (isLoading || error) {
    return (
      <QueryStatusDisplay isLoading={isLoading} error={error} />
    );
  }


  return (
    <div>
      <div className="font-heading text-gray-50 text-xl pl-4 bg-[#1E0947]">Les jeux les plus populaires</div>
      <div className="flex flex-col p-4 gap-4 bg-[image:var(--bt-gradient)] text-gray-50">
        {games && games.map((game) => (
          <CardGame key={game.id} game={game} isBestContributor={false} />

        ))}
      </div>
    </div>
  );
}

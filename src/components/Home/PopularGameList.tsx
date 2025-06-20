import CardGame from '../CardGame';
import { useQuery } from '@tanstack/react-query';
import { getAllGames } from '../../services/games.service';
import QueryStatusDisplay from '../QueryStatusDisplay';

export default function GameList() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['games'],
    queryFn: () => getAllGames({ limit: 5, random: true }),
  });

  if (isLoading || error) {
    return <QueryStatusDisplay isLoading={isLoading} error={error} />;
  }

  return (
    <div className="mx-auto">
      <div className="font-heading text-gray-50 text-xl pl-4 bg-[#1E0947]">
        Nos recommandations de jeux
      </div>
      <div className="flex flex-col p-4 gap-4 bg-[image:var(--bt-gradient)] text-gray-50">
        {data && data.games && data.games.length > 0 ? (
          data.games.map((game) => <CardGame key={game.id} game={game} />)
        ) : (
          <span>Aucun jeu trouvé</span>
        )}
      </div>
    </div>
  );
}

import CardGame from '../components/GameList/CardGame';
import { useQuery } from '@tanstack/react-query';
import { getAllGames } from '../services/games.service';
import QueryStatusDisplay from '../components/QueryStatusDisplay';

export function GameList() {
  const {
    data: games = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ['games'],
    queryFn: getAllGames,
  });

  <QueryStatusDisplay isLoading={isLoading} error={error} />;

  return (
    <div>
      <h1 className="title text-center w-full mt-8 text-4xl">Liste des jeux</h1>
      <div className="px-2 sm:px-8 md:px-16">
        <div className="flex max-sm:flex-col flex-row flex-wrap py-5 px-8 gap-8 bg-[image:var(--tb-gradient)] w-full">
          {games.map((game) => (
            <CardGame key={game.id} title={game.name} image={game.game_cover} slug={game.slug} />
          ))}
        </div>
      </div>
    </div>
  );
}

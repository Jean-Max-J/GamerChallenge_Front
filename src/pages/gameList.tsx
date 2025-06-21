import CardGame from '../components/GameList/CardGame';
import { useQuery } from '@tanstack/react-query';
import { getAllGames } from '../services/games.service';
import QueryStatusDisplay from '../components/QueryStatusDisplay';
import { useState } from 'react';
import FilterBox from '../components/GameList/filterBox';
import { getAllGenres } from '../services/genres.service';
import { getAllPlatforms } from '../services/platforms.service';

export function GameList() {
  const [page, setPage] = useState(1);
  const pageSize = 9;
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);

  const { data: genres } = useQuery({ queryKey: ['genres'], queryFn: getAllGenres });
  const { data: platforms } = useQuery({ queryKey: ['platforms'], queryFn: getAllPlatforms });

  const {
    data: paginatedGames,
    isLoading,
    error,
  } = useQuery({
    // On utilise la clé pour refetch quand les données changent (la surtout)
    queryKey: ['games', page, selectedGenres, selectedPlatforms],
    queryFn: () =>
      getAllGames({
        limit: pageSize,
        offset: (page - 1) * pageSize,
        genre: selectedGenres.length > 0 ? selectedGenres.join(',') : undefined,
        platform: selectedPlatforms.length > 0 ? selectedPlatforms.join(',') : undefined,
      }),
  });
  //On recupere la liste de jeux venant des data de la requetes
  const games = paginatedGames && paginatedGames.games ? paginatedGames.games : [];

  // on calcule le nombre de page max
  const numOfPages = Math.ceil(
    paginatedGames && paginatedGames.count ? paginatedGames.count / pageSize : 0,
  );

  // on transform le nombre de page en array et on compte l'index en lui definissant la longeur de nombre de page max
  // le _ c'est pour dire qu'aucun premier parametre n'est pas utilisé
  const pages = Array.from({ length: numOfPages }, (_, index) => index + 1);

  function toggleGenre(name: string) {
    setPage(1);
    setSelectedGenres((prev) =>
      prev.includes(name) ? prev.filter((g) => g !== name) : [...prev, name],
    );
  }

  function togglePlatform(name: string) {
    setPage(1);
    setSelectedPlatforms((prev) =>
      prev.includes(name) ? prev.filter((p) => p !== name) : [...prev, name],
    );
  }

  if (isLoading || error) {
    return <QueryStatusDisplay isLoading={isLoading} error={error} />;
  }

  return (
    <div className="flex flex-col items-center justify-center mx-8">
      <h1 className="title text-center w-full mt-8 text-4xl">Liste des jeux</h1>
      <div className=" bg-[#e2007a] p-3 mt-8 place-self-start h-90 md:h-50 max-md:w-full">
        <FilterBox
          genres={genres}
          platforms={platforms}
          selectedGenres={selectedGenres}
          selectedPlatforms={selectedPlatforms}
          onToggleGenre={toggleGenre}
          onTogglePlatform={togglePlatform}
        />
      </div>
      <div className="grid grid-cols-3 md:grid-rows-3 max-sm:grid-cols-1 max-xl:grid-cols-2 justify-start py-5 px-8 gap-8 bg-[image:var(--tb-gradient)] mb-8 mx-8 w-full min-h-screen">
        {games.length > 0 ? (
          games.map((game) => <CardGame key={game.id} game={game} />)
        ) : (
          <h2 className="lg:col-start-2 max-lg:col-span-2 text-center !font-heading text-4xl my-50">
            Aucun jeu trouvé
          </h2>
        )}
      </div>
      <div className="m-auto">
        {pages.map((pageNum: number) => (
          <button
            className="rounded-full bg-[#1e0947] text-[#3bf60d] px-4 py-2 mx-1 cursor-pointer hover:bg-[#3bf60d] hover:text-[#1e0947] transition-colors duration-300"
            key={pageNum}
            onClick={() => setPage(pageNum)}
          >
            {pageNum}
          </button>
        ))}
      </div>
    </div>
  );
}

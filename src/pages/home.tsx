import GameList from '../components/Home/PopularGameList';
import RunList from '../components/Home/RunList';
import { getAllRuns } from '../services/run.service';
import { useQuery } from '@tanstack/react-query';
import QueryStatusDisplay from '../components/QueryStatusDisplay';

export function Home() {

const {data: runs = [], isLoading, error} = useQuery({
    queryKey: ['runs'],
    queryFn: () => getAllRuns(10,0, 'created_at', 'desc'),
    
});


if (isLoading || error) {
    return (
        <QueryStatusDisplay isLoading={isLoading} error={error} />
    );
}

return (
    <>
      <div className="flex flex-col items-center mb-12">
        <h1 className="text-4xl text-center mb-6"> Ici, on se défie!</h1>
        <h3 className="text-xl text-center">Relevez le défi !</h3>
        <p className="m-auto">
          Bienvenue sur GamerChallenges, la plateforme où les joueurs de tous niveaux s'affrontent à
          travers des challenges fun et créatifs. <br />
          Propose, participe, vote... et grimpe dans le classement !
        </p>
      </div>

      <div className="flex justify-center">
        <div className="grow flex flex-col items-center">
          <div className="flex gap-5 lg:max-w-3/4 xs:max-w-100% lg:flex-row flex-col">
            <div>
              <iframe
                className="w-full mb-5"
                height="315"
                src="https://www.youtube.com/embed/W-MrhVPEqRo?si=ZOYDdp1nlHjUc6VJ"
                title="YouTube video player"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>

              <div className="grow">
                <RunList title="Derniers run réalisés" gradient="var(--tb-gradient)" runs={runs} />
              </div>
            </div>

            <div>
              <GameList />
            </div>
          </div>
        </div>
      </div>
      </>
  );
}

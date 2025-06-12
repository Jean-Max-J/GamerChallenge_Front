import GameList from '../components/Home/PopularGameList';
import RunList from '../components/Home/RunList';
import {homepageDataset} from '../data/fullDataset';
import { useEffect, useState } from 'react';
import { type IRun } from '../@types/run';

export function Home() {
  const [runs, setRuns] = useState<IRun[]>([]);


  useEffect(() => {
    setRuns(homepageDataset.runs);
  }, []);

  return (
    <>
      <div>
        <h1
          style={{
            color: 'white',
            fontSize: '2rem',
            fontFamily: 'Racing Sans One, cursive',
            textAlign: 'center',
            marginBottom: '2rem',
          }}
        >
          {' '}
          Ici, on se défie!
        </h1>
        <h3
          style={{
            color: 'white',
            fontSize: '20px',
            fontFamily: 'Roboto, sans-serif',
            textAlign: 'center',
            marginBottom: '2rem',
          }}
        >
          Relevez le défi ! <br />
          Bienvenue sur GamerChallenges, la plateforme où les joueurs de tous niveaux s'affrontent à
          travers des challenges fun et créatifs. <br />
          Propose, participe, vote... et grimpe dans le classement !
        </h3>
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
                <RunList title="Derniers run réalisés" gradient="var(--tb-gradient)" runs={runs}/>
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
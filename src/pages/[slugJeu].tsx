import { useParams } from 'react-router';
import { getGameBySlug } from '../services/data-placeholder';
import {gameDetailsPage} from '../data/fullDataset';
import { useState, useEffect } from 'react';
import type { IGame } from '../@types/game';
import type { IRun } from '../@types/run';

export default function DetailsJeu() {
  const { slugJeu } = useParams();
  const [jeu, setJeu] = useState<IGame | null>(null);
  const [challenges, setChallenges] = useState<IRun[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  //a voir pour refacto et mettre react query a la place
  useEffect(() => {
    async function fetchGame() {
      
      if (!slugJeu) {
        setError('Slug manquant');
        setIsLoading(false);
        return;
      }

      try {
        const gameData = gameDetailsPage.games[0];
        setJeu(gameData);

        const challengesData = gameDetailsPage.challenges;
        const challenges = challengesData.map((challenge) => {
            return {
                id: challenge.id,
                title: challenge.challenge_name,
                challenge_name: challenge.challenge_name,
                rank: null,
                rating: challenge.rating,
                username: challenge.username,
            }
        })
        setChallenges(challenges);

      } catch (err) {
        setError(err + 'Erreur de fetch des donnée du jeu');
      } finally {
        setIsLoading(false);
      }
    }

    fetchGame();
  }, [slugJeu]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!jeu) {
    return <div>No game data available</div>;
  }

  return (
    <div className="flex justify-center flex-col">
      <div className="mx-20 md:flex md:flex-row">
        <aside className="flex-2/3">
          <button className="btn btn-soft bg-[#e2007a] border hover:inset-shadow-[0_0_20px] hover:inset-shadow-[#3bf60d] w-52 text-lg">
            Proposer un défi
          </button>
          <img className="my-5" src={jeu.avatar} alt={jeu.name} />
        </aside>
        <section className="flex-4/3">
          <div className="flex flex-col text-center mb-5">
            <h1 className="text-4xl">{jeu.name}</h1>
            <span>Sortie le: {jeu.releaseDate?.toDateString()}</span>
            <span>Développé par: {jeu.developer}</span>
            <span>Édité par: {jeu.editor}</span>
          </div>
          <p>
            {jeu.synopsis}
          </p>
        </section>
      </div>

      <div className="mx-20 md:flex md:flex-row h-90 bg-[image:var(--tb-gradient)] overflow-y-auto max-md:text-center">
        <ul className="w-full lg:px-30 py-2 px-4 ">
          {challenges?.map((challenge) => (
            <li className="border-b border-white py-2" key={challenge.id}>
            <article className="flex max-md:flex-col flex-row justify-between items-center">
              <div className="sm:w-1/3 max-md:my-2">
                <h2>{challenge.title}</h2>
                <span><a href="#">Voir les défis</a></span>
              </div>
              <div className="flex flex-row max-md:flex-col justify-around sm:w-1/3 max-md:my-2">
                <span>
                  <div className="flex flex-grow ">
                    <div className="flex flex-grow flex-col">

                      <div className="rating">
                        {Array.from({ length: 5 }, (_, index) => (
                          <span className="text-3xl bg-transparent" key={index} style={{ color: index < (challenge.rating || 0) ? 'gold' : 'white' }}>
                            ★
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </span>
                <span>{challenge.username}</span>
              </div>
              <div className="flex flex-row max-md:flex-col justify-around sm:w-1/3 max-md:my-2">
                <span>{challenge.challengers_count} Participants</span>
                <span>{challenge.votes} Votes</span>
              </div>
            </article>
          </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

import { useParams } from 'react-router';
import { gameDetailsPage } from '../data/fullDataset';
import { useState, useEffect } from 'react';
import type { IGame } from '../@types/game';
import type { IRun } from '../@types/run';
import { useNavigate } from 'react-router';
import Button from '../components/button';
import { formatDate } from '../utils/formatDate';

export default function DetailsGame() {
  const navigate = useNavigate();
  const { slugGame } = useParams();
  const [game, setGame] = useState<IGame | null>(null);
  const [challenges, setChallenges] = useState<IRun[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  //a voir pour refacto et mettre react query a la place
  useEffect(() => {
    async function fetchGame() {
      if (!slugGame) {
        setError('Slug manquant');
        setIsLoading(false);
        return;
      }

      try {
        const gameData = gameDetailsPage.games[0];
        setGame(gameData);

        const challengesData = gameDetailsPage.challenges;
        const challenges = challengesData.map((challenge) => {
          return {
            id: challenge.id,
            title: challenge.challenge_name,
            challenge_name: challenge.challenge_name,
            challenge_description: challenge.challenge_description,
            rank: null,
            rating: challenge.rating,
            username: challenge.username,
            challengers_count: challenge.challengers_count,
            votes: challenge.votes,
            createdAt: challenge.createdAt,
          };
        });
        setChallenges(challenges);

        // const gameData = await getGameBySlug(slugGame);
        // setGame(gameData);
      } catch (err) {
        setError(err + 'Erreur de fetch des donnée du game');
      } finally {
        setIsLoading(false);
      }
    }

    fetchGame();
  }, [slugGame]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!game) {
    return <div>No game data available</div>;
  }

  return (
    <div className="flex justify-center flex-col max-sm:items-center">
      <div className="mx-20 md:flex md:flex-row">
        <aside className="flex-2/3">
          <Button
            onClick={() => navigate('/creer-un-defi', { state: { gameName: game.name } })}
            className="self-center w-52 text-lg"
          >
            Proposer un défi
          </Button>

          <img className="my-5" src={game.avatar} alt={game.name} />
        </aside>
        <section className="flex-4/3 sm:mx-5">
          <div className="flex flex-col text-center mb-7">
            <h1 className="text-4xl mb-7">{game.name}</h1>
            <span>
              Sortie le:{' '}
              {game.releaseDate ? formatDate(game.releaseDate) : 'Date de sortie non disponible'}
            </span>
            <span>Développé par: {game.developer}</span>
            <span>Édité par: {game.editor}</span>
          </div>
          <p>{game.synopsis}</p>
        </section>
      </div>

      <div className="mx-20 md:flex md:flex-row h-90 bg-[image:var(--tb-gradient)] overflow-y-auto max-md:text-center">
        <ul className="w-full lg:px-30 py-2 px-4 ">
          {challenges?.map((challenge) => (
            <li className="border-b border-white py-2" key={challenge.id}>
              <article className="flex max-md:flex-col flex-row justify-between items-center">
                <div className="sm:w-1/3 max-md:my-2">
                  <h2 className="text-xl font-bold hover:underline hover:text-accent hover:cursor-pointer">
                    {' '}
                    <a href={`/challenges/${challenge.id}`}>{challenge.title}</a>
                  </h2>
                  <span className="w-fit italic">{`${challenge.challenge_description?.slice(
                    0,
                    25,
                  )}...`}</span>
                </div>
                <span>
                  {challenge.createdAt
                    ? formatDate(challenge.createdAt)
                    : 'Date de création non disponible'}
                </span>
                <div className="flex flex-row max-md:flex-col justify-around sm:w-1/3 max-md:my-2">
                  <span>
                    <div className="flex flex-grow">
                      <div className="flex flex-grow flex-col">
                        <div className="rating">
                          {Array.from({ length: 5 }, (_, index) => (
                            <span
                              className="text-3xl bg-transparent"
                              key={index}
                              style={{ color: index < (challenge.rating || 0) ? 'gold' : 'white' }}
                            >
                              {index < (challenge.rating || 0) ? '★' : '☆'}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </span>
                  <span>🥇 {challenge.username}</span>
                </div>
                <div className="flex flex-row max-md:flex-col justify-around sm:w-1/3 max-md:my-2">
                  <div className="flex flex-col items-center">
                    👥
                    <span>
                      {challenge.challengers_count
                        ? challenge.challengers_count > 1
                          ? challenge.challengers_count + ' Participants'
                          : challenge.challengers_count + ' Participant'
                        : '0 Participants'}
                    </span>
                  </div>
                  <div className="flex flex-col items-center">
                    👍
                    <span>
                      {challenge.votes
                        ? challenge.votes > 1
                          ? challenge.votes + ' Votes'
                          : challenge.votes + ' Vote'
                        : '0 Votes'}
                    </span>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

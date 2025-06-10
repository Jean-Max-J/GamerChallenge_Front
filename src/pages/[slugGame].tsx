import { useParams } from 'react-router';
import { getGameBySlug } from '../services/data-placeholder';
import { useState, useEffect } from 'react';
import type { IGame } from '../data/games';

export default function DetailsGame() {
  const { slugGame } = useParams();
  console.log(slugGame);
  const [game, setGame] = useState<IGame | null>(null);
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
        const gameData = await getGameBySlug(slugGame);
        setGame(gameData);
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
          <button className="btn btn-soft bg-[#e2007a] border hover:inset-shadow-[0_0_20px] hover:inset-shadow-[#3bf60d] w-52 text-lg">
            Proposer un défi
          </button>
          <img className="my-5" src={game.image} alt={game.title} />
        </aside>
        <section className="flex-4/3 sm:mx-5">
          <div className="flex flex-col text-center mb-5">
            <h1 className="text-4xl">{game.title}</h1>
            <span>Sortie le: </span>
            <span>Développé par :</span>
            <span>Édité par :</span>
          </div>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus soluta vel eaque
            impedit exercitationem consequatur qui vero praesentium officiis at quam quibusdam velit
            voluptate, eos cupiditate ad error repellendus porro. Dolorum fuga deserunt voluptate
            sapiente enim ipsum dolorem rerum non, veniam id aliquam magni corporis adipisci
            quaerat, repellendus commodi eum, molestiae quis! Exercitationem illo aspernatur impedit
            error eos facilis doloremque. Eum magnam, ipsa earum quidem voluptatum aspernatur
            nesciunt ad laboriosam aut error. Repellendus modi obcaecati sequi laudantium repellat
            ipsam quaerat quas consequuntur vitae eveniet? Eum tempora aliquid cupiditate debitis
            excepturi!
          </p>
        </section>
      </div>
      <div className="mx-20 md:flex md:flex-row h-90 bg-[image:var(--tb-gradient)] overflow-y-auto max-md:text-center">
        <ul className="w-full lg:px-30 py-2 px-4 ">
          <li className="border-b border-white py-2">
            <article className="flex max-md:flex-col flex-row justify-between items-center">
              <div className="sm:w-1/3 max-md:my-2">
                <h2>{game.defi}</h2>
                <span>{game.defi}</span>
              </div>
              <div className="flex flex-row max-md:flex-col justify-around sm:w-1/3 max-md:my-2">
                <span>Ratings</span>
                <span>{game.pseudo}</span>
              </div>
              <div className="flex flex-row max-md:flex-col justify-around sm:w-1/3 max-md:my-2">
                <span>99 Participants</span>
                <span>99 Votes</span>
              </div>
            </article>
          </li>
          <li className="border-b border-white py-2">
            <article className="flex max-md:flex-col flex-row justify-between items-center">
              <div className="sm:w-1/3 max-md:my-2">
                <h2>{game.defi}</h2>
                <span>{game.defi}</span>
              </div>
              <div className="flex flex-row max-md:flex-col justify-around sm:w-1/3 max-md:my-2">
                <span>Ratings</span>
                <span>{game.pseudo}</span>
              </div>
              <div className="flex flex-row max-md:flex-col justify-around sm:w-1/3 max-md:my-2">
                <span>99 Participants</span>
                <span>99 Votes</span>
              </div>
            </article>
          </li>
          <li className="border-b border-white py-2">
            <article className="flex max-md:flex-col flex-row justify-between items-center">
              <div className="sm:w-1/3 max-md:my-2">
                <h2>{game.defi}</h2>
                <span>{game.defi}</span>
              </div>
              <div className="flex flex-row max-md:flex-col justify-around sm:w-1/3 max-md:my-2">
                <span>Ratings</span>
                <span>{game.pseudo}</span>
              </div>
              <div className="flex flex-row max-md:flex-col justify-around sm:w-1/3 max-md:my-2">
                <span>99 Participants</span>
                <span>99 Votes</span>
              </div>
            </article>
          </li>
          <li className="border-b border-white py-2">
            <article className="flex max-md:flex-col flex-row justify-between items-center">
              <div className="sm:w-1/3 max-md:my-2">
                <h2>{game.defi}</h2>
                <span>{game.defi}</span>
              </div>
              <div className="flex flex-row max-md:flex-col justify-around sm:w-1/3 max-md:my-2">
                <span>Ratings</span>
                <span>{game.pseudo}</span>
              </div>
              <div className="flex flex-row max-md:flex-col justify-around sm:w-1/3 max-md:my-2">
                <span>99 Participants</span>
                <span>99 Votes</span>
              </div>
            </article>
          </li>
          <li className="border-b border-white py-2">
            <article className="flex max-md:flex-col flex-row justify-between items-center">
              <div className="sm:w-1/3 max-md:my-2">
                <h2>{game.defi}</h2>
                <span>{game.defi}</span>
              </div>
              <div className="flex flex-row max-md:flex-col justify-around sm:w-1/3 max-md:my-2">
                <span>Ratings</span>
                <span>{game.pseudo}</span>
              </div>
              <div className="flex flex-row max-md:flex-col justify-around sm:w-1/3 max-md:my-2">
                <span>99 Participants</span>
                <span>99 Votes</span>
              </div>
            </article>
          </li>
        </ul>
      </div>
    </div>
  );
}

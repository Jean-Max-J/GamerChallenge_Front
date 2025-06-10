import { useParams } from 'react-router';
import { getGameBySlug } from '../services/data-placeholder';
import { useState, useEffect } from 'react';
import type { IGameCard } from '../@types/game';

export default function DetailsJeu() {
  const { slugJeu } = useParams();
  const [jeu, setJeu] = useState<IGameCard | null>(null);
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
        const gameData = await getGameBySlug(slugJeu);
        setJeu(gameData);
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
            <span>Sortie le: {jeu.releaseDate.toDateString()}</span>
            <span>Développé par: {jeu.developer}</span>
            <span>Édité par: {jeu.editor}</span>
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
                <h2>{jeu.name}</h2>
                <span>{jeu.synopsis}</span>
              </div>
              <div className="flex flex-row max-md:flex-col justify-around sm:w-1/3 max-md:my-2">
                <span>
                  <div className="flex flex-grow ">
                    <div className="flex flex-grow flex-col">

                      <div className="rating">
                        <input
                          type="radio"
                          name="rating"
                          className="mask mask-star-2 bg-secondary"
                          aria-label="1 star"
                          defaultChecked={jeu.rating === 1}
                        />
                        <input
                          type="radio"
                          name="rating"
                          className="mask mask-star-2 bg-secondary"
                          aria-label="2 star"
                          defaultChecked={jeu.rating === 2}
                        />
                        <input
                          type="radio"
                          name="rating"
                          className="mask mask-star-2 bg-secondary"
                          aria-label="3 star"
                          defaultChecked={jeu.rating === 3}
                        />
                        <input
                          type="radio"
                          name="rating"
                          className="mask mask-star-2 bg-secondary"
                          aria-label="4 star"
                          defaultChecked={jeu.rating === 4}
                        />
                        <input
                          type="radio"
                          name="rating"
                          className="mask mask-star-2 bg-secondary"
                          aria-label="5 star"
                          defaultChecked={jeu.rating === 5}
                        />
                      </div>
                    </div>
                  </div>
                </span>
                <span>{jeu.leaderboard[0].user.username}</span>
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
                <h2>{jeu.name}</h2>
                <span>{jeu.synopsis}</span>
              </div>
              <div className="flex flex-row max-md:flex-col justify-around sm:w-1/3 max-md:my-2">
                <span>
                  <div className="rating">
                    <input
                      type="radio"
                      name="rating"
                      className="mask mask-star-2 bg-secondary"
                      aria-label="1 star"
                      defaultChecked={jeu.rating === 1}
                    />
                    <input
                      type="radio"
                      name="rating"
                      className="mask mask-star-2 bg-secondary"
                      aria-label="2 star"
                      defaultChecked={jeu.rating === 2}
                    />
                    <input
                      type="radio"
                      name="rating"
                      className="mask mask-star-2 bg-secondary"
                      aria-label="3 star"
                      defaultChecked={jeu.rating === 3}
                    />
                    <input
                      type="radio"
                      name="rating"
                      className="mask mask-star-2 bg-secondary"
                      aria-label="4 star"
                      defaultChecked={jeu.rating === 4}
                    />
                    <input
                      type="radio"
                      name="rating"
                      className="mask mask-star-2 bg-secondary"
                      aria-label="5 star"
                      defaultChecked={jeu.rating === 5}
                    />
                  </div>
                </span>
                <span>{jeu.leaderboard[0].user.username}</span>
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
                <h2>{jeu.name}</h2>
                <span>{jeu.synopsis}</span>
              </div>
              <div className="flex flex-row max-md:flex-col justify-around sm:w-1/3 max-md:my-2">
                <span>
                  <div className="flex flex-grow ">
                    <div className="flex flex-grow flex-col">

                      <div className="rating">
                        <input
                          type="radio"
                          name="rating"
                          className="mask mask-star-2 bg-secondary"
                          aria-label="1 star"
                          defaultChecked={jeu.rating === 1}
                        />
                        <input
                          type="radio"
                          name="rating"
                          className="mask mask-star-2 bg-secondary"
                          aria-label="2 star"
                          defaultChecked={jeu.rating === 2}
                        />
                        <input
                          type="radio"
                          name="rating"
                          className="mask mask-star-2 bg-secondary"
                          aria-label="3 star"
                          defaultChecked={jeu.rating === 3}
                        />
                        <input
                          type="radio"
                          name="rating"
                          className="mask mask-star-2 bg-secondary"
                          aria-label="4 star"
                          defaultChecked={jeu.rating === 4}
                        />
                        <input
                          type="radio"
                          name="rating"
                          className="mask mask-star-2 bg-secondary"
                          aria-label="5 star"
                          defaultChecked={jeu.rating === 5}
                        />
                      </div>
                    </div>
                  </div>
                </span>
                <span>{jeu.leaderboard[0].user.username}</span>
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
                <h2>{jeu.name}</h2>
                <span>{jeu.synopsis}</span>
              </div>
              <div className="flex flex-row max-md:flex-col justify-around sm:w-1/3 max-md:my-2">
                  <span>
                  <div className="flex flex-grow ">
                    <div className="flex flex-grow flex-col">

                      <div className="rating">
                        <input
                          type="radio"
                          name="rating"
                          className="mask mask-star-2 bg-secondary"
                          aria-label="1 star"
                          defaultChecked={jeu.rating === 1}
                        />
                        <input
                          type="radio"
                          name="rating"
                          className="mask mask-star-2 bg-secondary"
                          aria-label="2 star"
                          defaultChecked={jeu.rating === 2}
                        />
                        <input
                          type="radio"
                          name="rating"
                          className="mask mask-star-2 bg-secondary"
                          aria-label="3 star"
                          defaultChecked={jeu.rating === 3}
                        />
                        <input
                          type="radio"
                          name="rating"
                          className="mask mask-star-2 bg-secondary"
                          aria-label="4 star"
                          defaultChecked={jeu.rating === 4}
                        />
                        <input
                          type="radio"
                          name="rating"
                          className="mask mask-star-2 bg-secondary"
                          aria-label="5 star"
                          defaultChecked={jeu.rating === 5}
                        />
                      </div>
                    </div>
                  </div>
                </span>
                <span>{jeu.leaderboard[0].user.username}</span>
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
                <h2>{jeu.name}</h2>
                <span>{jeu.synopsis}</span>
              </div>
              <div className="flex flex-row max-md:flex-col justify-around sm:w-1/3 max-md:my-2">
                <span>
                  <div className="flex flex-grow ">
                    <div className="flex flex-grow flex-col">

                      <div className="rating">
                        <input
                          type="radio"
                          name="rating"
                          className="mask mask-star-2 bg-secondary"
                          aria-label="1 star"
                          defaultChecked={jeu.rating === 1}
                        />
                        <input
                          type="radio"
                          name="rating"
                          className="mask mask-star-2 bg-secondary"
                          aria-label="2 star"
                          defaultChecked={jeu.rating === 2}
                        />
                        <input
                          type="radio"
                          name="rating"
                          className="mask mask-star-2 bg-secondary"
                          aria-label="3 star"
                          defaultChecked={jeu.rating === 3}
                        />
                        <input
                          type="radio"
                          name="rating"
                          className="mask mask-star-2 bg-secondary"
                          aria-label="4 star"
                          defaultChecked={jeu.rating === 4}
                        />
                        <input
                          type="radio"
                          name="rating"
                          className="mask mask-star-2 bg-secondary"
                          aria-label="5 star"
                          defaultChecked={jeu.rating === 5}
                        />
                      </div>
                    </div>
                  </div>
                </span>
                <span>{jeu.leaderboard[0].user.username}</span>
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

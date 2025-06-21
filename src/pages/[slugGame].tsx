import { NavLink, useNavigate, useParams } from 'react-router';
import Button from '../components/button';
import { formatDate } from '../utils/formatDate';
import { useQuery } from '@tanstack/react-query';
import { getGameBySlug } from '../services/games.service';
import QueryStatusDisplay from '../components/QueryStatusDisplay';
import GameGenreTag from '../components/gameGenreTag';
import { useAuth } from '../contexts/AuthContext';

export default function DetailsGame() {
  const { slugGame } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const {
    data: game,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['game'],
    queryFn: () => getGameBySlug(slugGame!),
    //sert a tout de même verifié si slugGame existe avant de lancer la requete
    //malgrés le non null asertion juste au dessus
    enabled: !!slugGame,
  });

  if (isLoading || error) {
    return <QueryStatusDisplay isLoading={isLoading} error={error} />;
  }
  return game ? (
    <div className="flex justify-center flex-col max-sm:items-center">
      <div className="mx-20 md:flex md:flex-row">
        <aside className="flex-2/3">
          {isAuthenticated ? (
            <Button
              onClick={() =>
                navigate('/creer-un-defi', {
                  state: { gameName: game.name, game_id: game.id, slugGame: slugGame },
                })
              }
              className="self-center w-52 text-lg"
            >
              Proposer un défi
            </Button>
          ) : null}
          <div
            className="lg:h-96 h-60 my-5 self-center bg-cover bg-center aspect-square rounded border-[#3cf60d] border"
            style={{ backgroundImage: `url(${game.game_cover})` }}
          ></div>

          {/* <img className="my-5 border-[#3cf60d] border" src={game.game_cover} alt={game.name} /> */}
        </aside>
        <section className="flex-4/3 sm:mx-5 mb-12">
          <div className="flex flex-col text-center mb-7">
            <h1 className="text-4xl mb-4">{game.name}</h1>
            <p className="mb-7">
              {game.Genres
                ? game.Genres.map((genre) => <GameGenreTag key={genre.id} name={genre.name} />)
                : ''}
            </p>
            <span>
              Sortie le:{' '}
              {game.release_date
                ? formatDate(new Date(game.release_date))
                : 'Date de sortie non disponible'}
            </span>
            <span>Développé par: {game.developper}</span>
            <span>Édité par: {game.editor}</span>
            <p>
              Disponible sur:{' '}
              {game.Platforms?.map((platform) => (
                <span key={platform.name} className="mx-1">
                  {platform.name}
                </span>
              ))}
            </p>
          </div>
          <p>{game.synopsis}</p>
        </section>
      </div>

      <div className="mx-20 md:flex md:flex-row h-90 bg-[image:var(--tb-gradient)] overflow-y-auto max-md:text-center">
        <ul className="w-full lg:px-30 py-2 px-4 ">
          {game.Challenges && game.Challenges.length > 0 ? (
            game.Challenges.map((challenge) => (
              <li className="border-b border-white py-2" key={challenge.id}>
                <article className="flex max-md:flex-col flex-row justify-between items-center">
                  <div className="sm:w-1/3 max-md:my-2">
                    <h2 className="text-xl font-bold hover:underline hover:text-accent hover:cursor-pointer">
                      {' '}
                      <NavLink to={`/challenges/${challenge.id}`}>{challenge.title}</NavLink>
                    </h2>
                    <span className="w-fit italic">{`${challenge.description?.slice(
                      0,
                      25,
                    )}...`}</span>
                  </div>
                  <span>
                    {challenge.created_at
                      ? formatDate(new Date(challenge.created_at))
                      : 'Date de création non disponible'}
                  </span>
                  <div className="flex flex-row max-md:flex-col justify-around sm:w-1/3 max-md:my-2">
                    <span>
                      <div className="flex flex-grow">
                        <div className="flex flex-grow flex-col">
                          {/* <div className="rating">
                            {Array.from({ length: 5 }, (_, index) => (
                              <span
                                className="text-3xl bg-transparent"
                                key={index}
                                style={{
                                  color:
                                    index < (challenge.VoteChallenges?.length || 0)
                                      ? 'gold'
                                      : 'white',
                                }}
                              >
                                {index < (challenge.VoteChallenges?.length || 0) ? '★' : '☆'}
                              </span>
                            ))}
                          </div> */}
                        </div>
                      </div>
                    </span>
                    {challenge.Participations?.[0]?.User?.username ? (
                      <NavLink to={`/profile/${challenge.Participations[0].User.username}`}>
                        &#x1F947; {challenge.Participations[0].User.username}
                      </NavLink>
                    ) : (
                      <span>Aucun participant</span>
                    )}
                  </div>
                  <div className="flex flex-row max-md:flex-col justify-around sm:w-1/3 max-md:my-2">
                    <div className="flex flex-col items-center">
                      👥
                      <span>
                        {challenge.Participations
                          ? challenge.Participations.length > 1
                            ? challenge.Participations.length + ' Participants'
                            : challenge.Participations.length + ' Participant'
                          : '0 Participants'}
                      </span>
                    </div>
                    <div className="flex flex-col items-center justify-center">
                      <span>
                        {challenge.VoteChallenges
                          ? challenge.VoteChallenges.length > 1
                            ? challenge.VoteChallenges.length + ' Votes'
                            : challenge.VoteChallenges.length + ' Vote'
                          : '0 VoteChallenges'}
                      </span>
                    </div>
                  </div>
                </article>
              </li>
            ))
          ) : (
            <p key={'no-challenges'} className="text-center">
              Aucun challenge pour le moment...
            </p>
          )}
        </ul>
      </div>
    </div>
  ) : (
    <div>Jeux non trouvé</div>
  );
}

import { useQuery } from '@tanstack/react-query';
import { getSearchByUsername } from '../services/search.service';
import QueryStatusDisplay from '../components/QueryStatusDisplay';
import Button from '../components/button';
import type { IParticipation } from '../@types/challenge';
import { formatDate } from '../utils/formatDate';
import { NavLink, useParams } from 'react-router';
import FollowList from '../components/FollowList/FollowList';
import { useFollow } from '../hooks/useFollow';
import ProfileGroupsList from '../components/ProfileGroupsList';

export default function UserProfile() {
  const { username } = useParams();

  const {
    data: user,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['user', username],
    queryFn: () => getSearchByUsername(username!),
    enabled: !!username,
  });

  const userId = user?.id ?? 0;

  const { isFollowing, toggleFollow } = useFollow(userId);

  if (isLoading || error) {
    return <QueryStatusDisplay isLoading={isLoading} error={error} />;
  }

  return (
    user && (
      <div className="h-full">
        <div key={user.id} className="flex flex-col justify-around items-center h-full w-full">
          <section className="flex flex-col items-center justify-center">
            <img className="w-32 h-32" src={user.avatar} alt={`Avatar de ${user.username}`} />
            <span>{user.username}</span>
            <Button className="mt-5" onClick={toggleFollow}>
              {isFollowing ? 'Ne plus suivre' : 'Suivre'}
            </Button>
          </section>
          <div className="flex flex-col md:flex-row w-full m-auto gap-20 justify-center items-baseline px-12">
            <section className="md:min-w-[20%] md:max-w-[40%] max-md:mx-auto">
              <h4 className="text-3xl !font-heading mb-5">List des suivis:</h4>
              {user.followings.length > 0 ? (
                <FollowList list={user.followings} />
              ) : (
                <span>Aucun follows pour le moment</span>
              )}
            </section>
            <section className="md:w-[50%] m-2 max-md:text-center max-md:place-self-center">
              <h4 className="text-3xl !font-heading">Runs du joueur: </h4>
              <ul className="mt-5 bg-[image:var(--tb-gradient)]">
                {user.Participations.length > 0 ? (
                  user.Participations.map((participation: IParticipation) => (
                    <li
                      className="flex md:flex-row flex-col justify-evenly p-4 m-4 border-b "
                      key={participation.id}
                    >
                      {/* <div className="card lg:card-side rounded-none shadow-none pb-1">
                        <div
                          className="h-50 sm:max-h-50 sm:max-w-50 self-center bg-cover bg-center aspect-square rounded border-[#3cf60d91] border"
                          style={{
                            backgroundImage: `url(${participation.Challenge.Game.game_cover})`,
                            backgroundSize: 'cover',
                            backgroundRepeat: 'no-repeat',
                          }}
                        ></div>
                      </div> */}
                      <div className="card-body">
                        <div className="flex flex-grow max-md:flex-col">
                          <div className="flex flex-grow flex-col pr-2 pb-2 mb-5 max-md:border-b border-[#3cf60d91]">
                            <NavLink
                              className="place-self-start text-lg text-shadow !font-heading hover:underline hover:text-accent hover:cursor-pointer"
                              to={`/jeux/${participation.Challenge.Game.slug}`}
                            >
                              {participation.Challenge.Game.name}
                            </NavLink>

                            <p className="place-self-start italic hover:underline hover:text-accent hover:cursor-pointer">
                              <NavLink to={`/challenges/${participation.challenge_id}`}>
                                {participation.Challenge.title}
                              </NavLink>
                            </p>
                            {/* <div className="rating">
                            {Array.from({ length: 5 }, (_, index) => (
                              <span
                                className="text-3xl bg-transparent"
                                key={index}
                                style={{ color: index < (rating || 0) ? 'gold' : 'white' }}
                              >
                                {index < (rating || 0) ? '★' : '☆'}
                              </span>
                            ))}
                          </div> */}
                          </div>
                          <div className="flex flex-col gap-4 justify-center max-md:items-center">
                            <div className="flex items-center gap-2"></div>
                            <div className="flex items-center gap-2">
                              <svg
                                className="w-8"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 512 512"
                              >
                                <path
                                  fill="white"
                                  d="M464 256A208 208 0 1 0 48 256a208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256zM188.3 147.1c7.6-4.2 16.8-4.1 24.3 .5l144 88c7.1 4.4 11.5 12.1 11.5 20.5s-4.4 16.1-11.5 20.5l-144 88c-7.4 4.5-16.7 4.7-24.3 .5s-12.3-12.2-12.3-20.9l0-176c0-8.7 4.7-16.7 12.3-20.9z"
                                />
                              </svg>
                              <NavLink to={participation.video_url}>Lien vers la vidéo</NavLink>
                            </div>
                            <div className="flex items-center gap-2">
                              <span>
                                {participation.dateSubmit
                                  ? `Date de publication: ${formatDate(
                                      participation.dateSubmit as Date,
                                    )}`
                                  : 'Date de publication non disponible'}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))
                ) : (
                  <span>Aucune participation enregistrer </span>
                )}
              </ul>
            </section>
            <section className="md:min-w-[20%] md:max-w-[40%] max-md:mx-auto">
              {user && user.groups && user.groups.length > 0 ? (
                <>
                  <h4 className="mb-5 !font-heading text-gray-50 text-xl px-4 bg-[#1E0947] mt-4">
                    Liste des groupes:
                  </h4>
                  <ProfileGroupsList groups={user.groups} />
                </>
              ) : (
                <span className="!font-heading text-gray-50 text-xl px-4 bg-[#1E0947] mt-4">
                  Aucun groupe pour le moment
                </span>
              )}
            </section>
          </div>
        </div>
      </div>
    )
  );
}

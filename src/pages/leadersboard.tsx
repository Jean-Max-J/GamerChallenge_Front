import { useQuery } from '@tanstack/react-query';
import { getAllUsers } from '../services/user.service';
import QueryStatusDisplay from '../components/QueryStatusDisplay';
import { getAllChallenges } from '../services/challenges.service';

import type { IPaginatedChallenges } from '../@types/challengeFilter';
import { NavLink } from 'react-router';

export default function Leadersboard() {
  const {
    data: usersList = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ['users'],
    queryFn: getAllUsers,
  });
  const {
    data: challengesList,
    isLoading: isLoadingChallenges,
    error: errorChallenges,
  } = useQuery<IPaginatedChallenges>({
    queryKey: ['challenges'],
    queryFn: () => getAllChallenges({ limit: 10 }),
  });

  if (isLoading || error || isLoadingChallenges || errorChallenges) {
    return <QueryStatusDisplay isLoading={isLoading} error={error} />;
  }

  const userLeaderboard = usersList
    .map((user) => {
      const totalVotes = user.Participations.reduce((sum, participation) => {
        return sum + (participation.VoteParticipations?.length || 0);
      }, 0);

      return {
        id: user.id,
        username: user.username,
        totalVotes,
      };
    })
    .sort((a, b) => b.totalVotes - a.totalVotes);

  const challengeLeaderboard =
    challengesList && challengesList.challenges
      ? challengesList.challenges
          .map((challenge) => {
            const totalVotes = challenge.Participations.reduce((sum, participation) => {
              return sum + (participation.VoteParticipations?.length || 0);
            }, 0);

            return {
              id: challenge.id,
              title: challenge.title,
              totalVotes,
            };
          })
          .sort((a, b) => b.totalVotes - a.totalVotes)
      : [];

  return (
    <div className="flex max-lg:flex-col flex-row max-xl:gap-10 gap-50 m-auto max-w-full">
      <section className="flex flex-col items-center justify-center sm:p-20 bg-[image:var(--tb-gradient)]">
        <h1 className="mb-5 text-4xl">Les 10 meilleurs challengers :</h1>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white">
              <th className="py-2 px-4">#</th>
              <th className="py-2 px-4">Nom</th>
              <th className="py-2 text-center">Votes</th>
            </tr>
          </thead>
          <tbody>
            {userLeaderboard.slice(0, 10).map((user, index) => (
              <tr key={user.id} className="border-b border-white">
                <td className="py-2 px-4">{index + 1}</td>

                <td className="py-2 px-4">
                  <NavLink className="hover:text-accent" to={`/profile/${user.username}`}>
                    {user.username}
                  </NavLink>
                </td>
                <td className="py-2 text-center">{user.totalVotes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="flex flex-col items-center justify-center p-20 bg-[image:var(--bt-gradient)]">
        <h1 className="mb-5 text-4xl">Les 10 Meilleurs challenges :</h1>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white">
              <th className="py-2 px-4">#</th>
              <th className="py-2 px-4">Nom</th>
              <th className="py-2 text-center">Votes</th>
            </tr>
          </thead>
          <tbody>
            {challengeLeaderboard.slice(0, 10).map((challenge, index) => (
              <tr key={challenge.id} className="border-b border-white">
                <td className="py-2 px-4">{index + 1}</td>
                <td className="py-2 px-4">
                  <NavLink className="hover:text-accent" to={`/challenges/${challenge.id}`}>
                    {challenge.title}
                  </NavLink>
                </td>
                <td className="py-2 text-center">{challenge.totalVotes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

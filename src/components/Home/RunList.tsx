import CardRun from './CardRun';

import type { IParticipation } from '../../@types/challenge';

export default function RunList({
  title,
  gradient,
  runs,
}: {
  title: string;
  gradient: string;
  runs: IParticipation[];
}) {
  return (
    <div className="max-md:w-screen mx-auto">
      <h2 className="font-heading text-gray-50 text-xl pl-4 bg-[#1E0947] mt-4">{title}</h2>
      <div className={`flex flex-col p-4 gap-4 bg-[image:${gradient}] text-gray-50`}>
        {runs.map((run) => (
          <CardRun
            key={run.id}
            id={run.id}
            User={run.User}
            Challenge={run.Challenge}
            title={run.Challenge.Game.name}
            slug={run.Challenge.Game.slug}
            challenge_name={run.Challenge.title}
            challenge_id={run.Challenge.id.toString()}
            rating={run.VoteParticipations.length}
            rank={Math.random()}
            username={run.User.username}
            user_avatar={run.User.avatar ? run.User.avatar : ''}
            video_url={run.video_url}
            game_cover={run.Challenge.Game.game_cover}
            created_at={run.created_at ? new Date(run.created_at) : new Date('')}
          />
        ))}
      </div>
    </div>
  );
}

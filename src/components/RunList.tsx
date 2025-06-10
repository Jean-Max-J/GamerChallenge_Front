import CardRun from './CardRun';
import type { IRun } from '../@types/run';

export default function RunList({title, gradient, challengeList}: {title: string, gradient: string, challengeList?: IRun[]}) {
  return (
    <div>
      <div className="font-heading text-gray-50 text-xl pl-4">{title}</div>
      <div className={`flex flex-col p-4 gap-4 bg-[image:${gradient}] text-gray-50`}>
        {challengeList?.map((challenge) => (
          <CardRun
            key={challenge.id}
            id={challenge.id}
            title={challenge.title}
            challenge_name={challenge.challenge_name}
            rating={challenge.rating}
            rank={challenge.rank}
            username={challenge.username}
            video_url={challenge.video_url}
            game_avatar={challenge.game_avatar}
          />
        ))}
      </div>
    </div>
  );
}

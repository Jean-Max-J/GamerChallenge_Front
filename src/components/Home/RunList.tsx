import CardRun from './CardRun';
import { type IRun } from '../../@types/run';

export default function RunList({title, gradient, runs}: {title: string, gradient: string, runs: IRun[]}) {
  return (
    <div>
      <div className="font-heading text-gray-50 text-xl pl-4 bg-[#1E0947] mt-4">{title}</div>
      <div className={`flex flex-col p-4 gap-4 bg-[image:${gradient}] text-gray-50`}>
        {runs.map((run) => (
          <CardRun
            key={run.id}
            id={run.id}
            title={run.title}
            challenge_name={run.challenge_name}
            game_id={run.game_id}
            challenge_id={run.challenge_id}
            rating={run.rating}
            rank={run.rank}
            username={run.username}
            video_url={run.video_url}
            game_avatar={run.game_avatar}
            createdAt={run.createdAt}
          />
        ))}
      </div>
    </div>
  );
}

import GameList from '../components/GameList';
import RunList from '../components/RunList';
import {homepageDataset} from '../data/fullDataset';
import { useEffect, useState } from 'react';
import { type IRun } from '../@types/run';

export function Home() {
  const [runs, setRuns] = useState<IRun[]>([]);


  useEffect(() => {
    setRuns(runCards());
  }, []);

  return (
    <div className="flex justify-center">
      <div className="flex gap-5 lg:max-w-3/4 xs:max-w-100% lg:flex-row flex-col">
        <div className="grow">
          <RunList title="Derniers run réalisés" gradient="var(--tb-gradient)" challengeList={runs}/>
        </div>
        <div>
          <GameList />
        </div>
      </div>
    </div>
  );
}

function runCards(): IRun[]
{
      const runs = homepageDataset.runs;
      
      return runs.map((run:IRun) => {
        return {
        id: run.id,
        title: run.title,
        challenge_name: run.challenge_name,
        game_avatar: run.game_avatar,
        username: run.username,
        rating: run.rating,
        rank: run.rank,
        video_url: run.video_url
      }
    });
}
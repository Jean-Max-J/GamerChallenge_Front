import GameList from '../components/GameList';
import RunList from '../components/RunList';
import fullDataset from '../data/fullDataset';
import { useEffect, useState } from 'react';
import { type IChallenge, type IChallengeCard } from '../@types/challenge';
import { type IGame } from '../@types/game';
import { type IRun } from '../@types/participation';
import { type IUser } from '../@types/user';
import { type IVote_Run } from '../@types/participation';

export function Home() {
  const [challenges, setChallenges] = useState<IChallengeCard[]>([]);


  useEffect(() => {
    setChallenges(challengeCards());
  }, []);

  return (
    <div className="flex justify-center">
      <div className="flex gap-5 lg:max-w-3/4 xs:max-w-100% lg:flex-row flex-col">
        <div className="grow">
          <RunList title="Derniers run réalisés" gradient="var(--tb-gradient)" challengeList={challenges}/>
        </div>
        <div>
          <GameList />
        </div>
      </div>
    </div>
  );
}

function challengeCards(): IChallengeCard[]
{
      const challenges = fullDataset.challenges;
      const users = fullDataset.users;  
      const games = fullDataset.games;
      const runs = fullDataset.runs;
      const vote_runs = fullDataset.vote_run;

      return challenges.map((challenge:IChallenge):IChallengeCard => {
      const creator = users.find((user:IUser) => user.id === challenge.user_id);
      const game = games.find((game:IGame) => game.id === challenge.game_id);
      const run = runs.find((run:IRun) => run.challenge_id === challenge.id);
      const rating = vote_runs.filter((vote_run:IVote_Run) => vote_run.run_id === run?.id).length;

      return {
        id: challenge.id,
        title: game?.name || "",
        challenge_name: challenge.title,
        game_avatar: game?.avatar || "",
        username: creator?.username || "",
        rating: rating,
        rank: null,
        video_url: run?.video_url || ""
      }
    });
}
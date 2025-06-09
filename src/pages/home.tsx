import GameList from '../components/GameList';
import RunList from '../components/RunList';
import games from '../data/games';

export function Home() {
  return (
    <div className="flex justify-center">
      <div className="flex gap-5 lg:max-w-3/4 xs:max-w-100% lg:flex-row flex-col">
        <div className="grow">
          <RunList title="Derniers run réalisés" gradient="var(--tb-gradient)" gameList={games}/>
        </div>
        <div>
          <GameList />
        </div>
      </div>
    </div>
  );
}

import GameList from '../components/GameList';
import RunList from '../components/RunList';

export function Home() {
  return (
    <div className="flex justify-center">
      <div className="flex gap-5 lg:max-w-3/4 xs:max-w-100% lg:flex-row md:flex-col">
        <div className="grow">
          <RunList />
        </div>
        <div>
          <GameList />
        </div>
      </div>
    </div>
  );
}

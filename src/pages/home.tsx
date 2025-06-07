import GameList from '../components/GameList';
import RunList from '../components/RunList';

export function Home() {
  return (
<>
    <div className="flex justify-center">
           

      <div className="flex flex-col gap-5 lg:max-w-3/4 xs:max-w-100% lg:flex-row ">
        <div className="grow flex flex-col">
             <div><iframe className="w-full" height="315" src="https://www.youtube.com/embed/W-MrhVPEqRo?si=ZOYDdp1nlHjUc6VJ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
          <RunList />
        </div>
        <div>
          <GameList />
        </div>
      </div>
    </div>
    </>
  );
}

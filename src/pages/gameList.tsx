import CardGame from "../components/GameList/CardGame"
import { homepageDataset } from "../data/fullDataset";

export function GameList() {
    return(
        <>
<h1 className="title text-center w-full my-8 text-2xl sm:text-3xl md:text-4xl text-gray-50 " style={{ fontFamily: 'Racing Sans One, cursive' }}>Liste des jeux</h1>
<div className="px-2 sm:px-8 md:px-16">
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 p-4 gap-6 bg-[image:var(--tb-gradient)] text-gray-50 w-full">
    {homepageDataset.games.map((game) => (
      <CardGame key={game.id} title={game.name} image={game.game_avatar} slug={game.slug} />
    ))}
  </div>
</div>
    </>
             );
    }
import GameList from '../components/GameList';
import RunList from '../components/RunList';

export function Home() {
  return (
<>
<div>
    <h1  style={{ color: 'white', fontSize: '2rem', fontFamily: 'Racing Sans One, cursive', textAlign:'center' }}> Le Gaming, pour les gamers</h1>
    <h3 style={{color:'white', fontSize:'20px', fontFamily:'Roboto, sans-serif', textAlign:'center', marginBottom:'2rem'}}>Relevez le défi ! <br />
    Bienveue sur GamerChallenges, la plateforme où les joueurs de tous niveaux s'affrontent à travers des challenges fun et créatifs. <br />
    Propose,participe,vote...et grimpe dans le classement !</h3>
</div>

    <div className="flex justify-center">
      <div className="flex flex-col gap-5 lg:max-w-3/4 xs:max-w-100% lg:flex-row ">
        <div className="grow flex flex-col">
             <div><iframe className="w-full" height="315" src="https://www.youtube.com/embed/W-MrhVPEqRo?si=ZOYDdp1nlHjUc6VJ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
          <RunList />

      <div className="flex gap-5 lg:max-w-3/4 xs:max-w-100% lg:flex-row flex-col">
        <div className="grow">
          <RunList title="Derniers run réalisés" gradient="var(--tb-gradient)"/>

        </div>
        <div>
          <GameList />
        </div>
      </div>
    </div>
    </>
  );
}

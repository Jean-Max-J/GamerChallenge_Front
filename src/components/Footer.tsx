import { NavLink } from 'react-router';

export default function Footer() {
  const style = {
    footer:
      'fixed bottom-0 h-[120px] w-screen flex items-center justify-center font-roboto bg-[image:var(--lr-gradient)]',
    grid: 'grid grid-cols-5 sm:grid-cols-7 grid-rows-5 gap-0 sm:w-1/2 w-full text-nowrap text-center text-sm',
    textCommon: 'text-center text-sm font-roboto',
    gamerChallenges:
      'text-[#350591] font-bold drop-shadow-[0_0_2px_rgba(0,255,0,1)] text-shadow-[0_0_2px_rgba(0,255,0,1)] font-heading place-self-center text-lg -m-[2px]',
    hover:
      'hover:text-green-500 hover:scale-110 hover:text-shadow-[0_0_2px_rgba(0,0,0)] hover:drop-shadow-[0_0_2px_rgba(0,0,0)]',
  };

  return (
    <footer className={style.footer}>
      <div className={style.grid}>
        <NavLink to="/" className={`col-start-3 sm:col-start-4 row-start-1 ${style.hover}`}>
          Jeux
        </NavLink>
        <NavLink to="/" className={`col-start-2 sm:col-start-3 row-start-2 ${style.hover}`}>
          Challenges
        </NavLink>
        <NavLink to="/" className={`col-start-1 sm:col-start-2 row-start-3 ${style.hover}`}>
          A propos
        </NavLink>
        <NavLink to="/" className={`col-start-2 sm:col-start-3 row-start-4 ${style.hover}`}>
          Contact
        </NavLink>
        <span className="col-start-3 sm:col-start-4 row-start-5 pointer-events-none">
          Crée par...
        </span>
        <NavLink to="/" className={`col-start-4 sm:col-start-5 row-start-4 ${style.hover}`}>
          Confidentialités
        </NavLink>
        <NavLink to="/" className={`col-start-5 sm:col-start-6 row-start-3 ${style.hover}`}>
          Mentions <span className="hidden sm:inline">Légales</span>
        </NavLink>
        <NavLink to="/" className={`col-start-4 sm:col-start-5 row-start-2 ${style.hover}`}>
          Jeux populaires
        </NavLink>
        <span
          className={`col-start-3 sm:col-start-4 row-start-3 ${style.gamerChallenges} pointer-events-none`}
        >
          GamerChallenges
        </span>
      </div>
    </footer>
  );
}

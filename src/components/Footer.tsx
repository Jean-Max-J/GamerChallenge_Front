import { NavLink } from 'react-router';

export default function Footer() {
  const style = {
    footer:
      'fixed bottom-0 h-[120px] w-screen flex items-center justify-center font-roboto bg-[image:var(--lr-gradient)]',
    grid: 'grid grid-cols-3 grid-rows-3 lg:grid-cols-7 lg:grid-rows-5 gap-0 lg:w-1/2 w-full text-nowrap text-center text-sm',
    gamerChallenges:
      'text-[#350591] font-bold drop-shadow-[0_0_2px_rgba(0,255,0,1)] text-shadow-[0_0_2px_rgba(0,255,0,1)] font-heading place-self-center text-sm lg:text-lg -m-[2px]',
    hover:
      'hover:text-green-500 hover:scale-110 hover:text-shadow-[0_0_2px_rgba(0,0,0)] hover:drop-shadow-[0_0_2px_rgba(0,0,0)]',
  };

  return (
    <footer className={style.footer}>
      <div className={style.grid}>
        {/* Ligne 1 */}
        <NavLink
          to="/"
          className={`col-start-1 row-start-1 lg:col-start-4 lg:row-start-1 ${style.hover}`}
        >
          Jeux
        </NavLink>
        <NavLink
          to="/"
          className={`col-start-2 row-start-1 lg:col-start-3 lg:row-start-4 ${style.hover}`}
        >
          Contact
        </NavLink>
        <NavLink
          to="/"
          className={`col-start-3 row-start-1 lg:col-start-5 lg:row-start-2 ${style.hover}`}
        >
          Mentions <span className="hidden lg:inline">Légales</span>
        </NavLink>

        {/* Ligne 2 */}
        <span
          className={`col-start-1 row-start-2 lg:col-start-4 lg:row-start-3 ${style.gamerChallenges} pointer-events-none`}
        >
          GamerChallenges
        </span>
        <NavLink
          to="/"
          className={`col-start-2 row-start-2 lg:col-start-3 lg:row-start-2 ${style.hover}`}
        >
          Jeux populaires
        </NavLink>
        <NavLink
          to="/"
          className={`col-start-3 row-start-2 lg:col-start-5 lg:row-start-4 ${style.hover}`}
        >
          A propos
        </NavLink>

        {/* Ligne 3 */}
        <NavLink
          to="/"
          className={`col-start-1 row-start-3 lg:col-start-2 lg:row-start-3 ${style.hover}`}
        >
          Challenges
        </NavLink>
        <NavLink
          to="/"
          className={`col-start-2 row-start-3 lg:col-start-6 lg:row-start-3 ${style.hover}`}
        >
          Confidentialités
        </NavLink>
        <span
          className={`col-start-3 row-start-3 lg:col-start-4 lg:row-start-5 pointer-events-none`}
        >
          Crée par la team
        </span>
      </div>
    </footer>
  );
}

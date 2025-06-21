import { NavLink } from 'react-router';
import logo from '../assets/Gamer_Challenge.png';
export default function Footer() {
  const style = {
    footer:
      'mt-10 h-[120px] w-full flex items-center justify-center font-roboto bg-[image:var(--rl-gradient)] lg:justify-center lg:items-center',
    grid: 'grid grid-cols-5 sm:grid-cols-7 grid-rows-5 gap-0 sm:w-1/2 text-nowrap text-center text-sm',
    textCommon: 'text-center text-sm font-roboto',
    gamerChallenges:
      'text-[#350591] font-bold drop-shadow-[0_0_2px_rgba(0,255,0,1)] text-shadow-[0_0_2px_rgba(0,255,0,1)] font-heading place-self-center text-lg -m-[4px]',
    hover:
      'hover:text-green-500 hover:scale-110 hover:text-shadow-[0_0_2px_rgba(0,0,0)] hover:drop-shadow-[0_0_2px_rgba(0,255,0,1)]',
  };

  return (
    <footer className={style.footer}>
      <div className={style.grid}>
        <NavLink
          to="/jeux"
          className={`max-sm:col-span-2  lg:col-start-4 row-start-1 ${style.hover}`}
        >
          Jeux
        </NavLink>
        <NavLink
          to="/classement"
          className={`max-sm:col-span-2  lg:col-start-3 row-start-2 ${style.hover}`}
        >
          Classement
        </NavLink>
        <NavLink
          to="/challenges"
          className={`max-sm:col-span-2 lg:col-start-2 row-start-4 lg:row-start-3 ${style.hover}`}
        >
          Défis
        </NavLink>
        <NavLink
          to="/contact"
          className={`max-sm:col-span-2  lg:col-start-3 row-start-5 lg:row-start-4 ${style.hover}`}
        >
          Contact
        </NavLink>
        <span className="col-start-4 lg:col-start-4 sm:col-start-6 row-start-5 pointer-events-none max-sm:hidden">
          Crée par Quintessium
        </span>
        <NavLink
          to="/a-propos"
          className={`col-start-4 lg:col-start-5 sm:col-start-6 row-start-4 ${style.hover}`}
        >
          A propos
        </NavLink>
        <NavLink
          to="/politique-de-confidentialites"
          className={`col-start-4 sm:col-start-6 row-start-2 lg:row-start-3 ${style.hover}`}
        >
          Confidentialités
        </NavLink>
        <NavLink
          to="/mentions-legales"
          className={`col-start-4 lg:col-start-5 sm:col-start-6 row-start-1 lg:row-start-2 ${style.hover}`}
        >
          Mentions <span className="hidden lg:inline">Légales</span>
        </NavLink>
        <NavLink
          to="/"
          className={`max-sm:col-span-5 lg:col-start-4 row-start-3 sm:col-start-4 ${style.gamerChallenges} ${style.hover}`}
        >
          <img src={logo} className="h-8 rounded place-self-center" alt="GamerChallenges Logo" />
        </NavLink>
      </div>
    </footer>
  );
}

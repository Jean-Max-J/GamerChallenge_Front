import { NavLink, useLocation } from 'react-router';
import { useIsMobile } from '../../hooks/useIsMobile';
import logo from '../../assets/Gamer_Challenge.png';

const style = {
  inlineSpace:
    'sm:px-4 hover:scale-110 hover:text-[#3bf60d] rounded active:scale-95 text-[#1e0947] text-shadow-[0_0_3px_#3bf60d] text-center',
};

export default function NavLinks() {
  /* pour recup les infos du liens actuel*/
  const location = useLocation();
  // Pour verifié si on est en mobile ou non via le custom hook
  const isMobile = useIsMobile();

  return (
    <div
      className={`h-full flex ${
        isMobile ? 'flex-col' : 'flex-row items-center px-4'
      } justify-between m-5 sm:m-0`}
    >
      <header className={`flex ${isMobile ? 'flex-col' : 'flex-row items-center'}`}>
        <ul className={`flex ${isMobile ? 'flex-col' : 'flex-row items-center'} gap-3`}>
          <li className={style.inlineSpace}>
            <NavLink to="/">
              <img
                src={logo}
                className="h-8 shadow-[inset_0_0_40px_#1e0947] rounded place-self-center"
              />
            </NavLink>
          </li>
          <li className={style.inlineSpace}>
            <NavLink
              /* pour souligner le lien actuel dans la navbar */
              className={`w-full ${location.pathname === '/' ? 'border-b border-[#3bf60d]' : ''}`}
              to="/"
            >
              Accueil
            </NavLink>
          </li>
          <li className={style.inlineSpace}>
            <NavLink
              className={`w-full ${
                location.pathname === '/jeux' ? 'border-b border-[#3bf60d]' : ''
              }`}
              to="/jeux"
            >
              Jeux
            </NavLink>
          </li>
          <li className={style.inlineSpace}>
            <NavLink
              className={`w-full ${
                location.pathname === '/challenges' ? 'border-b border-[#3bf60d]' : ''
              }`}
              to="/challenges"
            >
              Défis
            </NavLink>
          </li>
        </ul>
      </header>

      <ul className={`flex ${isMobile ? 'flex-col' : 'flex-row items-center'} gap-3`}>
        <li className={style.inlineSpace}>
          <NavLink
            className={`w-full ${
              location.pathname === '/se-connecter' ? 'border-b border-[#3bf60d]' : ''
            }`}
            to="/se-connecter"
          >
            Se connecter
          </NavLink>
        </li>
        <li className={style.inlineSpace}>
          <NavLink
            className={`w-full ${
              location.pathname === '/inscription' ? 'border-b border-[#3bf60d]' : ''
            }`}
            to="/inscription"
          >
            Créer un compte
          </NavLink>
        </li>
        <li className="self-center">
          <button className={style.inlineSpace}>Déconnexion</button>
        </li>
      </ul>
    </div>
  );
}

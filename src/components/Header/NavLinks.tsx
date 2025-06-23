import { NavLink, useLocation } from 'react-router';
import { useIsMobile } from '../../hooks/useIsMobile';
import logo from '../../assets/Gamer_Challenge.png';
import { useAuth } from '../../contexts/AuthContext';
import SearchBar from './SearchBar';
import NotifBox from './notifBox';

const style = {
  inlineSpace:
    'sm:px-4 hover:scale-110 hover:text-[#3bf60d] rounded active:scale-95 text-[white] text-shadow-[0_0_15px_#3bf60d] drop-shadow-[0_0_15px_#3bf60d] text-center animate-glow',
};

export default function NavLinks() {
  /* pour recup les infos du liens actuel*/
  const location = useLocation();
  // Pour verifié si on est en mobile ou non via le custom hook
  const isMobile = useIsMobile();

  const { user, logout } = useAuth();

  return (
    <div
      className={` w-full h-full flex ${
        isMobile ? 'flex-col' : 'bg-[image:var(--lr-gradient)] flex-row items-center px-4'
      } justify-between m-5 sm:m-0`}
    >
      <header className={`flex ${isMobile ? 'flex-col' : 'flex-row items-center'}`}>
        <ul className={`flex ${isMobile ? 'flex-col' : 'flex-row items-center'} gap-3`}>
          <li className={style.inlineSpace}>
            <NavLink to="/">
              <img
                src={logo}
                className="h-10 rounded place-self-center"
                alt="GamerChallenges Logo"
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
          <li className={style.inlineSpace}>
            <NavLink
              className={`w-full ${
                location.pathname === '/classement' ? 'border-b border-[#3bf60d]' : ''
              }`}
              to="/classement"
            >
              Classement
            </NavLink>
          </li>
          <li className={style.inlineSpace}>
            <NavLink
              className={`w-full ${
                location.pathname === '/groupes' ? 'border-b border-[#3bf60d]' : ''
              }`}
              to="/groupes"
            >
              Groupes
            </NavLink>
          </li>
        </ul>
      </header>
      {!isMobile && <SearchBar />}

      <ul className={`flex ${isMobile ? 'flex-col' : 'flex-row items-center'} gap-5`}>
        {!user && (
          <>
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
          </>
        )}
        {user && (
          <>
            <li className="self-center relative w-full">
              <NotifBox />
            </li>
            <li className="self-center">
              <NavLink
                className={`w-full text-nowrap ${
                  location.pathname === '/inscription' ? 'border-b border-[#3bf60d]' : ''
                }`}
                to="/profile"
              >
                Mon compte
              </NavLink>
            </li>
            <li className="self-center">
              <button className={style.inlineSpace} onClick={logout}>
                Déconnexion
              </button>
            </li>
          </>
        )}
      </ul>
    </div>
  );
}

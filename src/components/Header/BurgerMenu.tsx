import { useEffect, useState } from 'react';
import NavLinks from './NavLinks';
import { useLocation } from 'react-router';
import SearchBar from './SearchBar';

export default function BurgerMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  //On passe a false quand l'url change pour fermer le burger menu automatiquement
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const style = {
    burgerButton: 'bg-black block h-0.5 w-5 rounded-sm ',
    isOpenHeader:
      'w-screen flex justify-between border border-solid border-[#1e0947] mt-1 p-2 pr-10 bg-[#e2007a] ',
    isClosedHeader:
      'w-screen flex flex-row justify justify-between p-2 pr-10 h-10 border-[#1e0947] w-full bg-[#e2007a]',
    transition: 'transition-all duration-300 ease-out',
    contentTransition:
      'bg-[image:var(--burger-gradient)] pb-5 h-full scale-100 duration-500 ease-in-out transition-all block',
  };

  return (
    <div className={`${isOpen ? 'h-full font-roboto ' : ''} w-full fixed flex flex-col z-1`}>
      <header
        className={`${style.transition} ${!isOpen ? style.isClosedHeader : style.isOpenHeader}`}
      >
        <div className="self-center">
          <SearchBar />
        </div>
        <h3
          className={`font-bold drop-shadow-[0_0_2px_#3bf60d] text-[#350591] ${
            !isOpen ? 'hidden' : ''
          }`}
        >
          GamerChallenges
        </h3>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex flex-col justify-center items-center "
        >
          <span
            className={`${style.burgerButton} ${style.transition} ${
              !isOpen ? '-translate-y-0.5' : 'rotate-45 translate-y-0.5'
            }`}
          ></span>
          <span
            className={`${style.burgerButton} my-[1px] ${!isOpen ? 'opacity-100' : 'opacity-0'}`}
          ></span>
          <span
            className={`${style.burgerButton} ${
              !isOpen ? 'translate-y-0.5' : '-rotate-45 -translate-y-1'
            }`}
          ></span>
        </button>
      </header>

      {!isOpen ? (
        <div className="scale-0"></div>
      ) : (
        <div className={style.contentTransition}>
          <NavLinks />
        </div>
      )}
    </div>
  );
}

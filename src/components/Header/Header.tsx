import { useIsMobile } from '../../hooks/useIsMobile';
import BurgerMenu from './BurgerMenu';
import NavLinks from './NavLinks';

export default function Header() {
  const isMobile = useIsMobile();

  return (
    <header className="flex flex-row max-w-screen h-15 mb-10 z-1">
      {isMobile ? <BurgerMenu /> : <NavLinks />}
    </header>
  );
}

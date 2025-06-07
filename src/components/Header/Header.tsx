import { useIsMobile } from '../../hooks/useIsMobile';
import BurgerMenu from './BurgerMenu';
import NavLinks from './NavLinks';

export default function Header() {
  const isMobile = useIsMobile();

  return (
    <header className="w-screen bg-[#e2007a] h-10 mb-10 z-1">
      {isMobile ? <BurgerMenu /> : <NavLinks />}
    </header>
  );
}

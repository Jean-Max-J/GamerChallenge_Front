import { useEffect, useState } from 'react';

const MOBILE_BREAKPOINT = 786

export function useIsMobile() {
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const checkScreenSize = () => setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    checkScreenSize();

      window.addEventListener('resize', checkScreenSize);
      
      //on pense bien a demonter le listener pour eviter un leak / bug
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  return isMobile;
}

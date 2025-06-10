import { useEffect, useState } from 'react';
import type { LoadingScreenProps } from '../@types/loadingScreen';
import logo from '../assets/Gamer_Challenge.png';

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [text, setText] = useState('');

  const fullText = "Viens pour le fun, reste pour l'ego";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.substring(0, index));
      index++;

      if (index > fullText.length) {
        clearInterval(interval);
        setTimeout(() => {
          onComplete();
        }, 2500);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <>
      <div className="fixed inset-0 z-2 bg-radial from-40% to-100% from-[#350591] to-[#1e0947] flex flex-col items-center justify-center gap-5">
        <div className="w-[40vw] h-[3px] bg-[image:var(--lr-gradient)] rounded relative overflow-hidden">
          <div className="w-[40%] h-full bg-[#3bf60d] shadow-[0_0_5px_rgb(0,255,0)] animate-loading-bar"></div>
        </div>

        <div className="mb-4 md:text-4xl font-semibold flex flex-col items-center justify-center">
          <img src={logo} alt="" className="mb-10 w-[30vw]" />
          <h1 className="animate-glow">
            {text}
            <span className="animate-blink md:text-4xl font-bold">|</span>
          </h1>
        </div>

        <div className="w-[40vw] h-[3px] bg-[image:var(--rl-gradient)] rounded relative overflow-hidden">
          <div className="w-[40%] h-full bg-[#3bf60d] shadow-[0_0_5px_rgb(0,255,0)] animate-loading-bar-reverse"></div>
        </div>
      </div>
    </>
  );
}

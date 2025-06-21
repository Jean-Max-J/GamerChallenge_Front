import { useEffect, useState } from 'react';

function VoteDisplay({ vote }: { vote: number }) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
    const timeout = setTimeout(() => setAnimate(false), 300);
    return () => clearTimeout(timeout);
  }, [vote]);

  return (
    <div className="flex flex-row items-center justify-center text-xl font-bold  select-none rounded-full bg-secondary w-16 h-16">
      <span className={animate ? 'animate-pulse-scale animate-blink' : ''}>{`${vote}`}</span>
    </div>
  );
}

export default VoteDisplay;

import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  left: number;
  delay: number;
  duration: number;
  isPink: boolean;
}

//Tout le style ici pour eviter de poluer le composants et pouvoir le réduire
const style = {
  gradientBackground: {
    background: 'linear-gradient(180deg, #1e0947 0%, #350591 50%, #1e0947 100%)',
    position: 'absolute',
    inset: 0,
  } as React.CSSProperties,

  gridPerspective: {
    backgroundImage: `
        linear-gradient(rgba(226, 0, 122, 0.3) 1px, transparent 1px),
        linear-gradient(90deg, rgba(226, 0, 122, 0.3) 1px, transparent 1px)
      `,
    backgroundSize: '10px 10px',
    transform: 'perspective(500px) rotateX(60deg)',
    transformOrigin: 'center top',
    animation: 'gridMove 60s linear infinite',
    width: '200%',
    height: '200%',
    position: 'absolute',
    opacity: 0.3,
  } as React.CSSProperties,

  mountains: {
    background: `linear-gradient(
        to top,
        rgba(30, 9, 71, 0.9) 0%,
        rgba(53, 5, 145, 0.7) 50%,
        rgba(226, 0, 122, 0.3) 100%
      )`,
    clipPath: `polygon(
        0% 100%, 
        0% 70%, 
        25% 80%, 
        35% 50%, 
        45% 70%, 
        55% 40%, 
        65% 65%, 
        75% 45%, 
        85% 75%, 
        100% 55%, 
        100% 100%
      )`,
    animation: 'mountainGlow 12s ease-in-out infinite alternate',
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: '40%',
  } as React.CSSProperties,

  sun: {
    background: `radial-gradient(
        circle,
        #e2007a 0%,
        rgba(226, 0, 122, 0.8) 30%,
        rgba(226, 0, 122, 0.4) 60%,
        transparent 100%
      )`,
    animation: 'sunPulse 3s ease-in-out infinite alternate',
    position: 'absolute',
    top: '20%',
    left: '25%',
    width: '12rem',
    height: '12rem',
    borderRadius: '50%',
    transform: 'translateX(-50%)',
  } as React.CSSProperties,

  sunInner: {
    background: '#1e0947',
    animation: 'sunPulse 2s ease-in-out infinite alternate-reverse',
    position: 'absolute',
    top: '12%',
    left: '50%',
    width: '9rem',
    height: '9rem',
    borderRadius: '50%',
    transform: 'translateY(-50%)',
    opacity: 0.4,
  } as React.CSSProperties,

  particleBase: {
    position: 'absolute',
    width: '0.25rem',
    height: '0.25rem',
    borderRadius: '50%',
    top: '-50%',
  } as React.CSSProperties,

  scanlineBase: {
    position: 'absolute',
    width: '100%',
    height: '2px',
    boxShadow: '0 0 6px #e2007a',
    opacity: 0.2,
    pointerEvents: 'none',
    zIndex: 50,
  } as React.CSSProperties,
};

export default function Background() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const newParticles: Particle[] = [];
    for (let i = 0; i < 50; i++) {
      newParticles.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 15,
        duration: Math.random() * 10 + 10,
        isPink: Math.random() < 0.5,
      });
    }
    setParticles(newParticles);
  }, []);

  return (
    <div className="w-screen h-screen overflow-hidden absolute -z-1">
      {/* Fond d'écran */}
      <div style={style.gradientBackground} />

      {/* Grille animé et en perspective */}
      <div style={style.gridPerspective} />

      {/* Fausse montagnes en bas */}
      <div style={style.mountains} />

      {/* "Soleil" qui tourne */}
      <div style={style.sun}>
        <div style={style.sunInner} />
      </div>

      {/* Div des particules */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle) => (
          <div
            key={particle.id}
            style={{
              ...style.particleBase,
              left: `${particle.left}%`,
              background: particle.isPink ? '#e2007a' : '#350591',
              boxShadow: `0 0 10px ${particle.isPink ? '#e2007a' : '#350591'}`,
              animation: `float ${particle.duration}s linear infinite`,
              animationDelay: `${particle.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Scanlines CRT */}
      <div className="absolute inset-0 pointer-events-none z-50">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            style={{
              ...style.scanlineBase,
              top: 0,
              backgroundColor: 'rgba(226, 0, 122, 0.2)',
              animation: `vhsSweep ${12 + i * 0.6}s linear ${i * 0.4}s infinite alternate`,
            }}
          />
        ))}
      </div>

      {/* Les animations ne sont pas utilisé ailleurs qu'ici donc je les laisse dans le composant */}
      <style>{`
          @keyframes gridMove {
            0% { transform: perspective(500px) rotateX(60deg) translateY(0); }
            100% { transform: perspective(500px) rotateX(60deg) translateY(-50px); }
          }

          @keyframes mountainGlow {
            0% { filter: drop-shadow(0 0 20px rgba(226, 0, 122, 0.5)); }
            100% { filter: drop-shadow(0 0 40px rgba(59, 246, 13, 0.2)); }
          }

          @keyframes sunPulse {
            0% {
              transform: translateX(-50%) scale(1);
              box-shadow: 0 0 50px rgba(226, 0, 122, 0.8);
            }
            100% {
              transform: translateX(-50%) scale(1.1);
              box-shadow: 0 0 80px rgba(226, 0, 122, 1);
            }
          }
        
          @keyframes float {
            0% { top:100%; transform:translateY(100vh) translateX(0); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateY(-100px) translateX(100px); opacity: 0; }
          }
            
          @keyframes vhsSweep {
            0% {
              top: -2px;
              background-color: rgba(226, 0, 122, 0.7);
              filter: drop-shadow(0 0 2px rgba(53, 5, 145, 0.5));
            }
            10% { background-color: rgba(226, 0, 122, 0.4); }
            50% {
              background-color: rgba(226, 0, 122, 0.3);
              filter: drop-shadow(0 0 4px rgba(226, 0, 122, 0.4));
            }
            90% { background-color: rgba(226, 0, 122, 0.9); }
            100% {
              top: 100%;
              background-color: rgba(226, 0, 122, 0.5);
              filter: drop-shadow(0 0 2px rgba(53, 5, 145, 0.1));
            }
          }
        `}</style>
    </div>
  );
}

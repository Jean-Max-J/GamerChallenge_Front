import { useNavigate } from "react-router";

export default function NotFound() {
    const navigate = useNavigate();
    return (
    <div className="font-roboto min-h-screen overflow-hidden flex flex-col items-center justify-center relative bg-gradient-to-br from-primary to-secondary p-4">

      <div className="absolute w-[400px] h-[400px] bg-accent rounded-full blur-3xl opacity-50 animate-intensity z-0 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>

      <div className="text-[10rem] font-extrabold drop-shadow-[0_0_60px_#3bf60d] relative">
        404
      </div>
      <p className="text-2xl text-center mb-6 relative">
        Oops! La page que vous cherchez n'existe pas.
      </p>
      <button
        className="btn bg-transparent border-2 border-transparent hover:border-accent hover:border-2 relative"
        onClick={() => navigate('/')}>
        Accueil
      </button>

      <style>{`
        @keyframes intensity {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.1); }
        }
        .animate-intensity {
          animation: intensity 2s ease-in-out infinite;
        }
      `}</style>
    </div>
    );
}
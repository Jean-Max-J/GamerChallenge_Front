import games, { type IGame } from '../data/games.ts'; 


// simulation d'un getAll();
export function getAllGames(): IGame[]{
    return games;
  };
  
  // simulation par slug
  export const getGameBySlug = async (slug: string): Promise<IGame> => {
    const game = games.find(game => game.slug === slug);
    if (!game) {
      throw new Error('Jeu introuvable');
    }
    return game;
  };

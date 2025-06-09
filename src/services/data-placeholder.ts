import games, { type IGame } from '../data/games.ts'; 
import profiles, { type IProfile } from '../data/profile.tsx'; 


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

  export const getProfileById = async (id: number): Promise<IProfile> => {
    const profile = profiles.find(profile => profile.id === id);
    if (!profile) {
      throw new Error('Profil introuvable');
    }
    return profile;
  };
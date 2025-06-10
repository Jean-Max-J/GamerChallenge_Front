
import { type IGame } from '../@types/game';
import { type IProfile } from '../@types/user';

import {homepageDataset, profilePage} from '../data/fullDataset';
import type { IRun } from '../@types/run';


// simulation d'un getAll();
export const getAllGames = async (): Promise<IGame[]> => {
    return homepageDataset.games;
};
  
// simulation par slug
export const getGameBySlug = async (slug: string): Promise<IGame> => {

    const game = homepageDataset.games.find((game:IGame) => game.slug === slug) as IGame;

    if (!game) {
      throw new Error('Jeu introuvable');
    }
    return {
      id: game.id,
      name: game.name,
      synopsis: game.synopsis,
      releaseDate: game.releaseDate,
      editor: game.editor,
      developer: game.developer,
      avatar: game.avatar,
      rating: 2,
      leaderboard: [
        {
          user: {
            id: 1,
            firstname: "Biche",
            lastname: "VNR",
            username: "BicheVNR",
            email: "biche.vnr@example.com",
            createdAt: new Date()
          },
          rank: 1,
          avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp"
        }
      ]
    };
  };

  export const getProfileById = async (id: number): Promise<IProfile> => {
    const profile = profilePage.profiles.find(profile => profile.id === id);
    if (!profile) {
      throw new Error('Profil introuvable');
    }
    return profile;
  };

  export const getAllRuns = async (): Promise<IRun[]> => {
    return homepageDataset.runs;
  };

  export const getRunById = async (id: number): Promise<IRun> => {
    const run = homepageDataset.runs.find(run => run.id === id);
    if (!run) {
      throw new Error('Run introuvable');
    }
    return run;
  };
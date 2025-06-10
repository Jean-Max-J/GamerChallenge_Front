
import { type IGame, type IGameCard } from '../@types/game';
import { type IProfile } from '../@types/user';
import { type IChallenge } from '../@types/challenge';

import fullDataset from '../data/fullDataset';

// simulation d'un getAll();
export function getAllGames(): IGame[]{
    return fullDataset.games;
  };
  
  // simulation par slug
  export const getGameBySlug = async (slug: string): Promise<IGameCard> => {

    const game = fullDataset.games.find((game:IGame):boolean => {
      return game.slug === slug;
    });

    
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
    const profile = fullDataset.profiles.find(profile => profile.id === id);
    if (!profile) {
      throw new Error('Profil introuvable');
    }
    return profile;
  };

  export const getAllChallenges = async (): Promise<IChallenge[]> => {
    return fullDataset.challenges;
  };

  export const getChallengeById = async (id: number): Promise<IChallenge> => {
    const challenge = fullDataset.challenges.find(challenge => challenge.id === id);
    if (!challenge) {
      throw new Error('Défi introuvable');
    }
    return challenge;
  };
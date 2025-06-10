import games, { type IGame } from '../data/games.ts'; 
import profiles, { type IProfile } from '../data/profile.tsx'; 
import runs, { type IRun } from '../data/runs.tsx'; 
import challenges, { type IChallenge } from '../data/challenge.tsx';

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

  export const getAllRuns = async (): Promise<IRun[]> => {
    return runs;
  };

  export const getRunById = async (id: number): Promise<IRun> => {
    const run = runs.find(run => run.id === id);
    if (!run) {
      throw new Error('Run introuvable');
    }
    return run;
  };
    
  export const getAllChallenges = async (): Promise<IChallenge[]> => {
    return challenges;
  };

  export const getChallengeById = async (id: number): Promise<IChallenge> => {
    const challenge = challenges.find(challenge => challenge.id === id);
    if (!challenge) {
      throw new Error('Défi introuvable');
    }
    return challenge;
  };
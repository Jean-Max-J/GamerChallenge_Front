import type { IGame } from "./game";

export interface IPaginatedGames {
    count:number;
    games: IGame[];
    page: number;
    pageSize: number;
  }
  
  export interface IGetAllGamesParams {
    genre?: string; 
    platform?: string; 
    sort?: string;     
    order?: 'asc' | 'desc';
    limit?: number;
    offset?: number;
    random?: boolean;
  }

 export interface IFilterItem {
    id: number;
    name: string;
  }
  
  export interface GameFiltersProps {
    genres: IFilterItem[] | undefined;
    platforms: IFilterItem[] | undefined;
    selectedGenres: string[];
    selectedPlatforms: string[];
    onToggleGenre: (name: string) => void;
    onTogglePlatform: (name: string) => void;
  }
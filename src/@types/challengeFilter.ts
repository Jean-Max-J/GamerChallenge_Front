import type { IChallenge } from "./challenge";

export interface IPaginatedChallenges {
    count:number;
    challenges: IChallenge[];
    page: number;
    pageSize: number;
  }
  
  export interface IGetAllChallengeParams {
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
  
  export interface ChallengeFiltersProps {
    genres?: IFilterItem[]
    platforms?: IFilterItem[]
    selectedGenres: string[];
    selectedPlatforms: string[];
    onToggleGenre: (name: string) => void;
    onTogglePlatform: (name: string) => void;
  }
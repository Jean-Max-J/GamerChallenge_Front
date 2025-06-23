import type { IUser } from "./user";

export type Groups = {
    id?: number;
    name: string;
    description:string;
    created_at?: string;
    updated_at?: string 
    members? : IUser[];
}

export type PaginatedGroups ={
    groups: Groups[];
    count:number;
}
export type GroupsPagination = {
    limit?: number;
    offset?: number;
}

export type ProfileGroupsListProps = {
    groups: Groups[];
  };

  export interface GroupMessage {
    id: number;
    group_id: number;
    user_id: number;
    content: string;
    created_at: string;
    updated_at: string;
    //J'aurai pu metter un partial de IUser je pense, mais je suis aller au plus simple
    sender?: {id: number, username: string};
  }

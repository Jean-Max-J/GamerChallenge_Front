export type Groups = {
    id?: number;
    name: string;
    description:string;
    created_at?: string;
    updated_at?: string 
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
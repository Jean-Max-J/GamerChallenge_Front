import type { GroupMessage, Groups, GroupsPagination, PaginatedGroups } from '../@types/groups';
import axiosConfig from './axiosConfig'; 


export async function getAllGroups(query?: GroupsPagination): Promise<PaginatedGroups> {
    const response = await axiosConfig.get('/groups', { params: query });
    return response.data;
};

export async function joinGroup(id: number): Promise<void> {
    const response = await axiosConfig.post(`/groups/${id}/join`);
    return response.data;
};

export async function leaveGroup(id: number): Promise<void> {
    const response = await axiosConfig.post(`/groups/${id}/leave`);
    return response.data;
};

export async function getGroupById(id: number): Promise<Groups> {
    const response = await axiosConfig.get(`/groups/${id}`);
    return response.data;
};

export async function getGroupMessages(groupId: number): Promise<GroupMessage[]> {
    const response = await axiosConfig.get(`/groups/${groupId}/messages`);
    return response.data;
  }
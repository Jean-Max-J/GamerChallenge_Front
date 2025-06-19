import axiosConfig from "./axiosConfig";
import type { IParticipation } from "../@types/challenge";

export async function getAllRuns(limit: number, offset: number, sortField: string, sortOrder: string): Promise<IParticipation[]> {
    const response = await axiosConfig.get('/participations', {
        params: {
           limit: limit,
           offset: offset,
           sortField: sortField,
           sortOrder: sortOrder  
        }
    });
    return response.data;
}

export async function getRunById(id: number): Promise<IParticipation> {
    const response = await axiosConfig.get(`/participation/${id}`);
    return response.data;
}

export async function createRun(run: IParticipation): Promise<IParticipation> {
    const response = await axiosConfig.post('/participation', run);
    return response.data;
}

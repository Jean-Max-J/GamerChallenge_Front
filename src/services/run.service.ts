import axiosConfig from "./axiosConfig";
import type { IRun } from "../@types/run";

export async function getAllRuns(limit: number, offset: number, sortField: string, sortOrder: string): Promise<IRun[]> {
    const response = await axiosConfig.get('/participations', {
        params: {
           limit: limit,
           offset: offset,
           sortField: sortField,
           sortOrder: sortOrder  
        }
    });
    console.log(response.data);
    return response.data;
}

export async function getRunById(id: number): Promise<IRun> {
    const response = await axiosConfig.get(`/participation/${id}`);
    return response.data;
}

export async function createRun(run: IRun): Promise<IRun> {
    const response = await axiosConfig.post('/participation', run);
    return response.data;
}

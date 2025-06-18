import axiosConfig from './axiosConfig';

export async function addFollow(id: number) {
    const response = await axiosConfig.post('/follow', { id });
    return response.data;
};

export async function removeFollow(id: number){
    const response = await axiosConfig.delete(`/follow/${id}`);
    return response.data
}

export async function checkFollow(id: number) {
    const response = await axiosConfig.get(`/follow/check/${id}`);
    return response.data; // Renvoi un boolean
  }
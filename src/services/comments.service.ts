import type ICommentary from '../@types/commentary';
import getCsrf from '../utils/getCsrf';
import axiosConfig from './axiosConfig';

const csrfToken = getCsrf('csrfToken');

export async function getChallengeComment(id: number): Promise<ICommentary[]> {
    const response = await axiosConfig.get(`/comments/${id}`);
    return response.data;
};

export async function postComment(challenge_id: number, content: string): Promise<ICommentary>{
    const response = await axiosConfig.post(`/comments/`, { challenge_id, content }, 
        { headers: { 'x-csrf-token': csrfToken } }
    );

    console.log(response.data);
    return response.data
}
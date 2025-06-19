import axiosConfig from './axiosConfig';

export async function addVote(id: number) {
    const response = await axiosConfig.post(`/voteChallenge`,  { challenge_id: id });

    return response.data;
};

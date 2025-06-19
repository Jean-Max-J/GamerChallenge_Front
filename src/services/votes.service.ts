import axiosConfig from './axiosConfig';


// * Vote pour les challenges
export async function addVote(id: number) {
    const response = await axiosConfig.post(`/voteChallenge`,  { challenge_id: id });

    return response.data;
};


// * VOte pour les participations
export async function addVoteRun(id: number) {
    const response = await axiosConfig.post(`/voteParticipation`,  { participation_id: id });

    return response.data;
};

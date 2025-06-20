import axiosConfig from './axiosConfig';
import ChallengePage from '../pages/[challengeId]';


export const CreateParticipation = async (participationVideoUrl: string, challengeId: string, participationDescription: string) => {
const response = await axiosConfig.post('/participation/create', {
    video_url: participationVideoUrl,
    challenge_id: Number(challengeId), // convertit "1" → 1
    description : participationDescription,
  });
  return response.data;
};

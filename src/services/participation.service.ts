import getCsrf from '../utils/getCsrf';
import axiosConfig from './axiosConfig';



export const CreateParticipation = async (participationVideoUrl: string, challengeId: string, participationDescription: string) => {
  const csrfToken = getCsrf('csrfToken');
const response = await axiosConfig.post('/participation/create', {
    video_url: participationVideoUrl,
    challenge_id: Number(challengeId), // convertit "1" → 1
    description : participationDescription,
  },
  { headers: { 'x-csrf-token': csrfToken } });
  return response;
};

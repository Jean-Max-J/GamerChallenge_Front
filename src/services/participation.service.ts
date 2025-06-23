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

export const UpdateParticipation = async (participationVideoUrl: string, challengeId: string, participationDescription: string, participationId: number) => {
  const csrfToken = getCsrf('csrfToken');
const response = await axiosConfig.put('/participation/update', {
    video_url: participationVideoUrl,
    challenge_id: Number(challengeId), // convertit "1" → 1
    description : participationDescription,
    participation_id: Number(participationId),
  },
  { headers: { 'x-csrf-token': csrfToken } });
  return response;
};
  
export const DeleteParticipation = async (participationId: number) => {
  const csrfToken = getCsrf('csrfToken');
const response = await axiosConfig.delete(`/participation/${participationId}`, 
  { headers: { 'x-csrf-token': csrfToken } });
  return response;
};
  
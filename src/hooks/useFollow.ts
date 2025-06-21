import { toast } from 'react-toastify';
import { useAuth } from '../contexts/AuthContext';
import { addFollow, removeFollow, checkFollow } from '../services/follow.service';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

export function useFollow(following_id: number) {
  const { user, isAuthenticated} = useAuth();
  const queryClient = useQueryClient();

  const queryKey = ['isFollowing', user?.id, following_id];



  // on c heck si l'utilisateur follow déjà
  const { data: isFollowing } = useQuery({
    queryKey,
    queryFn: async () => {    
        return checkFollow(following_id);},
    enabled: !!user?.id && !!following_id,
  });

  // Mutation pour follow ** https://tanstack.com/query/latest/docs/framework/react/guides/mutations **
  // contrairement aux queries les mutations servent a modifier et façon plus dynamique 
  const followMutation = useMutation({
    mutationFn: () => addFollow(following_id),
    onSuccess: () => {
      queryClient.setQueryData(queryKey, true);
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
  });

  // Mutation pour unfollow pareil qu'en hhaut
  const unfollowMutation = useMutation({
    mutationFn: () => removeFollow(following_id),
    onSuccess: () => {
      queryClient.setQueryData(queryKey, false);
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
  });

  // Toggle entre follow / unfollow
  const toggleFollow = () => {
    if(!isAuthenticated){
      toast.error('Veuillez vous connecter pour suivre quelqu\'un', {theme:"colored"})
      return;
    }

    if (isFollowing) {
      unfollowMutation.mutate();
    } else {
      followMutation.mutate();
    }
  };

  return {
    isFollowing,
    toggleFollow,
  };
}

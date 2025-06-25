import { toast } from 'react-toastify';
import { useAuth } from '../contexts/AuthContext';
import { joinGroup, leaveGroup } from '../services/groups.service';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export function useGroupMembership() {
  const { user, isAuthenticated } = useAuth();
  const queryClient = useQueryClient();

    // On recup la liste des groups de l'user
  const isMember = (groupId: number) => user && user.groups && Array.isArray(user.groups) ? user.groups.some(group => group.id === groupId) : false;


  //On mutationne (???) pour rejoindre le groupe
  const joinMutation = useMutation({
    mutationFn: (groupId: number) => joinGroup(groupId),
    onSuccess: () => {
      // On invalide la liste des groupes et user pour forcer refresh
      queryClient.invalidateQueries({ queryKey: ['groups'] });
      queryClient.invalidateQueries({ queryKey: ['user'] });
      toast.success("Groupe rejoint !");
    },
    onError: (error) => {
      toast.error(`Erreur lors de l'adhésion : ${error.message || error}`, { theme: 'colored' });
    },
  });

    //Et rebelotte mais pour leave cette fois 
  const leaveMutation = useMutation({
    mutationFn: (groupId: number) => leaveGroup(groupId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['groups'] });
      queryClient.invalidateQueries({ queryKey: ['user'] });
      toast.warning("Groupe quitté !");
    },
    onError: (error) => {
      toast.error(`Erreur lors de la sortie : ${error.message || error}`, { theme: 'colored' });
    },
  });


  const toggleMembership = (groupId: number) => {
    if (!isAuthenticated) {
      toast.error("Veuillez vous connecter pour gérer vos groupes", { theme: 'colored' });
      return;
    }
    if (isMember(groupId)) {
      leaveMutation.mutate(groupId);
    } else {
      joinMutation.mutate(groupId);
    }
  };

  return {
    isMember,
    toggleMembership,
  };
}

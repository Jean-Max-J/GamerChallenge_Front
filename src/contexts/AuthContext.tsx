import { createContext, useContext, type ReactNode } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import type { AuthContextType } from '../@types/authcontext';
import type { IUser } from '../@types/user';
import { getUserData } from '../services/user.service';
import { getNotifications } from '../services/notification.service';
import { useNavigate } from 'react-router';
import { authLogout } from '../services/auth.service';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // React Query : fetch user connecté via /user/me (cookie + token)
  const { data, isLoading, refetch } = useQuery({
    queryKey: ['user'],
    queryFn: getUserData,
    retry: false,
    //On ne refetch pas le user quand on reçoit un focus sur la fenetre
    refetchOnWindowFocus: false,
  });

  const {
    data: notifications = [],
    isLoading: notificationsLoading,
    refetch: refetchNotifications,
  } = useQuery({
    queryKey: ['notifications', data?.user],
    queryFn: () => getNotifications(),
    enabled: !!data,
  });

  const user = data?.user ?? null;
  const isAuthenticated = data && data.isAuthenticated ? data?.isAuthenticated : false;

  const login = (userData: IUser) => {
    // Met à jour le cache React Query pour ['user']
    queryClient.setQueryData(['user'], {
      user: userData,
      isAuthenthicated: data?.isAuthenticated,
    });
  };

  const logout = () => {
    // Clear le user dans cache React Query
    queryClient.setQueryData(['user'], null);
    authLogout();
    navigate('/');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isLoading,
        refetch,
        isAuthenticated,
        notifications,
        notificationsLoading,
        refetchNotifications,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

//A deplacer dans un hook custom
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

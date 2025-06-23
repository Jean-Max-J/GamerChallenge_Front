import type { IUser, INotification } from "./user";

export type AuthContextType = {
  user: IUser | null;
  login: (userData: IUser) => void;
  logout: () => void;
  isLoading: boolean;
  refetch: () => void;
  isAuthenticated: boolean;
  notifications: INotification[] | null;
  notificationsLoading: boolean;
  refetchNotifications: () => void;
  };
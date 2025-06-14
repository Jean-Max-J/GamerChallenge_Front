import React, { createContext, useContext, useState, useEffect } from 'react';
import type { AuthContextType } from '../@types/authcontext';
import type { IUser } from '../@types/user';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<IUser | null>(null);

  // check le localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (userData: IUser) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  //pour l'instant comme le logout est pas geré dans le backend on le fais ici
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
};

//eslint veux mettre ça dans un fichier separé dans le dossier hook d'ou le warning
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

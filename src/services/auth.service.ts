import type { IUser } from '../@types/user';
import { setIsAuthenticated } from '../utils/isAuthenthicated';
import axiosConfig from './axiosConfig';

export async function authSignUp({
  lastname,
  firstname,
  email,
  password,
  username,
  passwordConfirm,
}: {
  lastname: string;
  firstname: string;
  email: string;
  password: string;
  username: string;
  passwordConfirm: string;
}): Promise<void> {
  const response = await axiosConfig.post('/signup', {
    lastname,
    firstname,
    email,
    password,
    username,
    passwordConfirm,
  });

  return response.data;
  
}

export async function authLogin({
  email,
  password,
}: {
  email: string;
  password: string;
}): Promise<{ user: IUser }> {
  const response = await axiosConfig.post('/login', {
    email,
    password,
  });

  return response.data;
}


export async function authLogout(){
  const response = await axiosConfig.post('/logout');
  setIsAuthenticated(false);
  return response.data
}

export async function authVerifyAccount(token: string){
  const response = await axiosConfig.get(`/verify/${token}`);
  return response.data;
}

export async function authResetPassword(token: string, password: string){
  const response = await axiosConfig.post(`/reset-password/${token}`, { password });
  return response.data;
}
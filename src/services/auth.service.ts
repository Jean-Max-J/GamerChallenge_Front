import type { IUser } from '../@types/user';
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
  localStorage.setItem('user', JSON.stringify(response.data.user));

  return response.data;
}

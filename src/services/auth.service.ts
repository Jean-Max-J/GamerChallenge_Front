import type { IUser } from "../@types/user";
import axiosConfig from "./axiosConfig";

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
  console.log(response);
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



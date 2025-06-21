import type { IUser } from "../@types/user";
import getCsrf from "../utils/getCsrf";
import { setIsAuthenticated } from "../utils/isAuthenthicated";
import axiosConfig from "./axiosConfig";

export async function getUserData(): Promise<{ user: IUser , isAuthenticated: boolean}> {
    const response = await axiosConfig.get(
      `/user/me`,
      { withCredentials: true},
    );

    //On change le flag avec ce que la reponse nous donne
    setIsAuthenticated(response.data.isAuthenthicated);
    return response.data;
  }

  export async function getAllUsers(): Promise<IUser[]> {
    const response = await axiosConfig.get(
      `/users`,
      { withCredentials: true},
    );

    return response.data;
  }

  export async function updateUser(updatedUser: Partial<IUser>): Promise<IUser> {
    const csrfToken = getCsrf('csrfToken');
    const response = await axiosConfig.put(
      '/user/profil/update',
      updatedUser,
      {
        headers: {
          'x-csrf-token': csrfToken,
        },
      }
    );
  
    return response.data;
  }
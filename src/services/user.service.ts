import type { IUser } from "../@types/user";
import { setIsAuthenticated } from "../utils/isAuthenthicated";
import axiosConfig from "./axiosConfig";

export async function getUserData(): Promise<{ user: IUser }> {
    const response = await axiosConfig.get(
      `/user/me`,
      { withCredentials: true},
    );

    //On change le flag avec ce que la reponse nous donne
    setIsAuthenticated(response.data.isAuthenthicated);
    return response.data;
  }

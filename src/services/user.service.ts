import type { IUser } from "../@types/user";
import axiosConfig from "./axiosConfig";

export async function getUserData(): Promise<{ user: IUser }> {
    const response = await axiosConfig.get(
      `/user/me`,
      { withCredentials: true},
     
    );
  
    return response.data;
  }

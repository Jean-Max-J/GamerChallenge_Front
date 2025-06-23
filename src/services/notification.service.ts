import type { INotification } from "../@types/user";
import axiosConfig from "./axiosConfig";

export const getNotifications = async (): Promise<INotification[] | null> => {
    const response = await axiosConfig.get('/notifications');
    console.log(response);
    if (!response) return null;
    return response.data;
};

export const deleteNotification = async (id: number): Promise<boolean | null> => {
    const response = await axiosConfig.delete(`/notifications/${id}`);
    if (!response) return null;
    return response.data;
};
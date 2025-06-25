import type { IParticipation } from './challenge';
import type { FollowProps } from './follow';
import type { Groups } from './groups';

export interface IUser {
  id?: number;
  firstname: string;
  lastname: string;
  username: string;
  email: string;
  avatar?: string;
  stream: string;
  createdAt?: Date;
  followings: FollowProps[];
  Participations: IParticipation[];
  isAuthenticated: boolean;
  groups: Groups[];
}

export interface IProfile extends IUser {
  age: number;
  avatar: string;
}

export interface INotification {
  id: number;
  following_id: number;
  type: string;
  content: string;
  createdAt: Date;
  followed: { id: number; username: string };
}

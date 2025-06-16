export interface IUser {
  id?: number;
  firstname: string;
  lastname: string;
  username: string;
  email: string;
  avatar?: string;
  createdAt?: Date;
}

export interface IProfile extends IUser {
  age: number;
  avatar: string;
}

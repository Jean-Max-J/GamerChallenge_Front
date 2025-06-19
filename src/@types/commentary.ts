import type { IUser } from "./user";

export default interface ICommentary {
    content: string;
    created_at?: Date;
    user_id: number;
    challenge_id: number;
    User: IUser
}
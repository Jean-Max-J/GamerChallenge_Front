export interface IProfile{
    id: number;
    firstname: string;
    lastname: string;
    username: string;
    age: number;
    email: string;
    avatar: string;
}
export default [
    {
        id: 1,
        firstname: "John",
        lastname: "Doe",
        username: "johndoe",
        age: 25,
        email: "john.doe@example.com",
        avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp"
    },
    {
        id: 2,
        firstname: "Jane",
        lastname: "Doe",
        username: "janedoe",
        age: 25,
        email: "jane.doe@example.com",
        avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp"
    }
] as IProfile[];

export interface IProfile{
    id: number;
    firstname: string;
    lastname: string;
    username: string;
    age: number;
    email: string;
    avatar: string;
    createdAt: Date;
}
export default [
    {
        id: 1,
        firstname: "Biche",
        lastname: "VNR",
        username: "BicheVNR",
        age: 25,
        email: "biche.vnr@example.com",
        avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
        createdAt: new Date()
    },
    {
        id: 2,
        firstname: "mystere",
        lastname: "Martin",
        username: "mystereMartin",
        age: 25,
        email: "mystere.martin@example.com",
        avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
        createdAt: new Date()
    },
    {
        id: 3,
        firstname: "Hass",
        lastname: "Ania",
        username: "BadHass",
        age: 25,
        email: "hass.ania@example.com",
        avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
        createdAt: new Date()
    },
    {
        id: 4,
        firstname: "Jean-max",
        lastname: "Kakaroto",
        username: "Chichi's fanboy",
        age: 25,
        email: "jean-max.kakaroto@example.com",
        avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
        createdAt: new Date()
    },
    {
        id: 5,
        firstname: "Benoit",
        lastname: "Herisson",
        username: "Ragum",
        age: 25,
        email: "benoit.herisson@example.com",
        avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
        createdAt: new Date()
    }
] as IProfile[];

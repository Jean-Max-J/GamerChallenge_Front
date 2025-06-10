export interface IGame{
    title: string;
    defi: string;
    rating: number;
    pseudo: string;
    videolink: string;
    image: string;
    avatar: string;
    slug: string;
}
export default [
    {
        title : "The Legend of Zelda: Breath of the Wild",
        defi : "Complete the game without using any armor",
        slug: "the-legend-of-zelda-breath-of-the-wild",
        rating : 5,
        pseudo : "ZeldaMaster",
        videolink : "https://www.youtube.com/watch?v=example1",
        image : "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
        avatar : "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp"
    },
    {
        title : "Super Mario Odyssey",
        defi : "Collect all Power Moons in the game",
        slug: "super-mario-odyssey",
        rating : 4,
        pseudo : "MarioFan",
        videolink : "https://www.youtube.com/watch?v=example2",
        image : "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
        avatar : "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp"
    },
    {
        title : "Dark Souls III",
        slug: "dark-souls-iii",
        defi : "Complete the game without leveling up",
        rating : 5,
        pseudo : "SoulsPlayer",
        videolink : "https://www.youtube.com/watch?v=example3",
        image : "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
        avatar : "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp"
    },
    
    {
        title : "Dark Souls III",
        slug: "dark-souls-iii",
        defi : "Complete the game without leveling up",
        rating : 5,
        pseudo : "SoulsPlayer",
        videolink : "https://www.youtube.com/watch?v=example3",
        image : "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
        avatar : "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp"
    }
]as IGame[];
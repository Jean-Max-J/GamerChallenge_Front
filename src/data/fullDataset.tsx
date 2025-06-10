export const homepageDataset = {
    "runs": 
    [
        {
            id: 1,
            game_avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
            title: "The Legend of Zelda: Breath of the Wild",
            challenge_name: "Speedrun any%",
            rating: 2,
            username: "BicheVNR",
            video_url: "https://www.youtube.com/watch?v=example1",
        },
        {
            id: 2,
            game_avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
            title: "Super Mario Odyssey",
            challenge_name: "Speedrun any%",
            rating: 3,
            username: "BadHass",
            video_url: "https://www.youtube.com/watch?v=example2",
        }
    ],
    "games": [
        {
            id: 1,
            game_avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
            name : "The Legend of Zelda: Breath of the Wild",
            slug : "the-legend-of-zelda-breath-of-the-wild"
        },
        {
            id: 2,
            game_avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
            name : "Super Mario Odyssey",
            slug : "super-mario-odyssey"
        }
    ]
}

export const profilePage = {
    "profiles": [
        {
            id: 1,
            firstname: "Biche",
            lastname: "VNR",
            username: "BicheVNR",
            email: "biche.vnr@example.com",
            avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
            age: 20,
            createdAt: new Date()
        },
        {
            id: 2,
            firstname: "Bad",
            lastname: "Hass",
            username: "BadHass",
            email: "bad.hass@example.com",
            avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
            age: 20,
            createdAt: new Date()
        }
    ],    "doneRuns": [
        {
            id: 1,
            game_avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
            title: "The Legend of Zelda: Breath of the Wild",
            challenge_name: "Speedrun any%",
            rating: 2,
            rank: 1,
            video_url: "https://www.youtube.com/watch?v=example1",
        },
        {
            id: 2,
            game_avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
            title: "Super Mario Odyssey",
            challenge_name: "Speedrun any%",
            rating: 1,
            rank: 3,
            video_url: "https://www.youtube.com/watch?v=example2",
        }
    ],
    "currentRuns": [
        {
            id: 1,
            game_avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
            title: "The Legend of Zelda: Breath of the Wild",
            challenge_name: "Speedrun any%",
            rating: 2,
            video_url: "https://www.youtube.com/watch?v=example1",
        },
        {
            id: 2,
            game_avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
            title: "Super Mario Odyssey",
            challenge_name: "Speedrun any%",
            rating: 3,
            video_url: "https://www.youtube.com/watch?v=example2",
        }
    ]
}

export const gameDetailsPage = {
    "games": [
        {
            id: 1,
            avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
            name: "The Legend of Zelda: Breath of the Wild",
            developer: "Nintendo",
            editor: "Nintendo",
            releaseDate: new Date(),
            synopsis: "The Legend of Zelda: Breath of the Wild est un jeu d'adventure et de combat en temps réel développé et édité par Nintendo."
        },
        {
            id: 2,
            avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
            name: "Super Mario Odyssey",
            developer: "Nintendo",
            editor: "Nintendo",
            releaseDate: new Date(),
            synopsis: "Super Mario Odyssey est un jeu d'adventure et de combat en temps réel développé et édité par Nintendo."
        }
    ],
    "challenges": [
        {
            id: 1,
            challenge_name: "Speedrun any%",
            rating: 2,
            username: "BicheVNR",
            challengers_count: 2,
            votes: 3,
        },
        {
            id: 2,
            challenge_name: "Speedrun low%",
            rating: 3,
            username: "BadHass",
            challengers_count: 2,
            votes: 3,
        }
    ]
}
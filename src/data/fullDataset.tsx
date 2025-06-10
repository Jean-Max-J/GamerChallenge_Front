export default {
    "challenges": 
    [
        {
            id: 1,
            title: "Speedrun any%",
            slug: "speedrun-any",
            description: "Finir le jeu le plus vite possible sans aucune restriction",
            rules: "Rules: Sous l'emprise de stupéfiants tu ne seras pas!",
            createdAt: new Date(),
            user_id: 1,
            game_id: 1
        },
        {
            id: 2,
            title: "Speedrun any%",
            slug: "speedrun-any",
            description: "Finir le jeu le plus vite possible sans aucune restriction",
            rules: "Rules: Ta femme, loin de toi elle sera!",
            createdAt: new Date(),
            user_id: 2,
            game_id: 2
        }
    ],
    "vote_challenge": [
        {
            id: 1,
            user_id: 1,
            challenge_id: 1,
            createdAt: new Date()
        },
        {
            id: 2,
            user_id: 2,
            challenge_id: 2,
            createdAt: new Date()
        }
    ],
    "runs": [
        {
            id: 1,
            video_url: "https://www.youtube.com/watch?v=example1",
            description: "Participation 1",
            createdAt: new Date(),
            user_id: 1,
            challenge_id: 1
        },
        {
            id: 2,
            video_url: "https://www.youtube.com/watch?v=example2",
            description: "Participation 2",
            createdAt: new Date(),
            user_id: 2,
            challenge_id: 2
        }
    ],
    "vote_run": [
        {
            id: 1,
            user_id: 1,
            run_id: 1,
            createdAt: new Date()
        },
        {
            id: 2,
            user_id: 2,
            run_id: 2,
            createdAt: new Date()
        }
    ],
    "users": [
        {
            id: 1,
            firstname: "Biche",
            lastname: "VNR",
            username: "BicheVNR",
            email: "biche.vnr@example.com",
            createdAt: new Date()
        },
        {
            id: 2,
            firstname: "mystere",
            lastname: "Martin",
            username: "mystereMartin",
            email: "mystere.martin@example.com",
            createdAt: new Date()
        },
        {
            id: 3,
            firstname: "Hass",
            lastname: "Ania",
            username: "BadHass",
            email: "hass.ania@example.com",
            createdAt: new Date()
        },
        {
            id: 4,
            firstname: "Jean-max",
            lastname: "Kakaroto",
            username: "Chichi's fanboy",
            email: "jean-max.kakaroto@example.com",
            createdAt: new Date()
        },
        {
            id: 5,
            firstname: "Benoit",
            lastname: "Herisson",
            username: "Ragum",
            email: "benoit.herisson@example.com",
            createdAt: new Date()
        }
    ],
    "profiles": [
        {
            id: 1,
            firstname: "Biche",
            lastname: "VNR",
            username: "BicheVNR",
            email: "biche.vnr@example.com",
            avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
            age: 25,
            createdAt: new Date()
        },
        {
            id: 2,
            firstname: "mystere",
            lastname: "Martin",
            username: "mystereMartin",
            email: "mystere.martin@example.com",
            avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
            age: 25,
            createdAt: new Date()
        },
        {
            id: 3,
            firstname: "Hass",
            lastname: "Ania",
            username: "BadHass",
            email: "hass.ania@example.com",
            avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
            age: 25,
            createdAt: new Date()
        },
        {
            id: 4,
            firstname: "Jean-max",
            lastname: "Kakaroto",
            username: "Chichi's fanboy",
            email: "jean-max.kakaroto@example.com",
            avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
            age: 25,
            createdAt: new Date()
        },
        {
            id: 5,
            firstname: "Benoit",
            lastname: "Herisson",
            username: "Ragum",
            email: "benoit.herisson@example.com",
            avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp",
            age: 25,
            createdAt: new Date()
        }
    ],
    "games": [
        {
            id: 1,
            name : "The Legend of Zelda: Breath of the Wild",
            synopsis : "Switch game",
            releaseDate : new Date(),
            editor : "Nintendo",
            developer : "Nintendo",
            slug: "the-legend-of-zelda-breath-of-the-wild",
            avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp"
        },
        {
            id: 2,
            name : "Super Mario Odyssey",
            synopsis : "Switch game",
            releaseDate : new Date(),
            editor : "Nintendo",
            developer : "Nintendo",
            slug: "super-mario-odyssey",
            avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp"
        },
        {
            id: 3,
            name : "Dark Souls III",
            synopsis : "Thanks god it's not a switch game",
            releaseDate : new Date(),
            editor : "FromSoftware",
            developer : "FromSoftware",
            slug: "dark-souls-iii",
            avatar: "https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp"
        }
    ],
    "platforms": [
        {
            id: 1,
            name: "Switch"
        },
        {
            id: 2,
            name: "PC"
        },
        {
            id: 3,
            name: "PS5"
        }
    ],
    "genders": [
        {
            id: 1,
            name: "Action"
        },
        {
            id: 2,
            name: "Aventure"
        }
    ],
    "game_platform": [
        {
            game_id: 1,
            platform_id: 1
        },
        {
            game_id: 2,
            platform_id: 2
        },
        {
            game_id: 3,
            platform_id: 3
        }
    ],
    "game_gender": [
        {
            game_id: 1,
            gender_id: 1
        },
        {
            game_id: 2,
            gender_id: 2
        },
        {
            game_id: 3,
            gender_id: 3
        }
    ]
}
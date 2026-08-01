
// =========================
// Get Elements
// =========================

const ageInput = document.getElementById("age");
const occasionInput = document.getElementById("occasion");
const interestInput = document.getElementById("interest");
const budgetInput = document.getElementById("budget");

const findBtn = document.getElementById("findBtn");
const moreBtn = document.getElementById("moreBtn");

const resultsSection =
    document.getElementById("resultsSection");

const giftGrid =
    document.getElementById("giftGrid");

const resultsInfo =
    document.getElementById("resultsInfo");

const themeBtn =
    document.getElementById("themeBtn");


// =========================
// Gift Database
// =========================

const gifts = {

    technology: {

        low: [

            {
                name: "Phone Stand",
                emoji: "📱",
                price: "300–600 EGP",
                description:
                    "A useful accessory for watching videos and studying."
            },

            {
                name: "Power Bank",
                emoji: "🔋",
                price: "600–1,000 EGP",
                description:
                    "Useful for charging a phone while outside."
            },

            {
                name: "LED Desk Light",
                emoji: "💡",
                price: "500–900 EGP",
                description:
                    "A cool light for a desk or bedroom."
            },

            {
                name: "Wireless Earbuds",
                emoji: "🎧",
                price: "700–1,000 EGP",
                description:
                    "Great for music, videos, and everyday use."
            },

            {
                name: "Phone Case",
                emoji: "📲",
                price: "300–800 EGP",
                description:
                    "A useful gift that can also match their style."
            }

        ],

        medium: [

            {
                name: "Bluetooth Speaker",
                emoji: "🔊",
                price: "1,200–2,500 EGP",
                description:
                    "A portable speaker for music anywhere."
            },

            {
                name: "Wireless Charger",
                emoji: "🔌",
                price: "1,200–2,000 EGP",
                description:
                    "A modern and useful charging accessory."
            },

            {
                name: "Smart Lamp",
                emoji: "💡",
                price: "1,500–2,500 EGP",
                description:
                    "A colorful smart light for a room."
            },

            {
                name: "Mini Projector",
                emoji: "📽️",
                price: "2,500–3,000 EGP",
                description:
                    "Great for movies and videos at home."
            },

            {
                name: "Smart Home Speaker",
                emoji: "🏠",
                price: "2,000–3,000 EGP",
                description:
                    "A useful smart device for the home."
            }

        ],

        high: [

            {
                name: "Smart Watch",
                emoji: "⌚",
                price: "3,500+ EGP",
                description:
                    "A practical gift for everyday activities."
            },

            {
                name: "Premium Headphones",
                emoji: "🎧",
                price: "5,000+ EGP",
                description:
                    "High-quality sound for music and entertainment."
            },

            {
                name: "Tablet",
                emoji: "📱",
                price: "8,000+ EGP",
                description:
                    "Useful for studying, work, and entertainment."
            },

            {
                name: "Smart Home Device",
                emoji: "🏠",
                price: "4,000+ EGP",
                description:
                    "A modern addition to a smart home."
            },

            {
                name: "Portable Monitor",
                emoji: "🖥️",
                price: "6,000+ EGP",
                description:
                    "Useful for work, study, and travel."
            }

        ]

    },


    sports: {

        low: [

            {
                name: "Football",
                emoji: "⚽",
                price: "500–900 EGP",
                description:
                    "A great gift for someone who loves football."
            },

            {
                name: "Sports Water Bottle",
                emoji: "💧",
                price: "300–600 EGP",
                description:
                    "Useful for training, school, and sports."
            },

            {
                name: "Sports Cap",
                emoji: "🧢",
                price: "400–800 EGP",
                description:
                    "A simple and stylish sports accessory."
            },

            {
                name: "Football T-Shirt",
                emoji: "👕",
                price: "500–1,000 EGP",
                description:
                    "A comfortable gift for a football fan."
            },

            {
                name: "Training Cones",
                emoji: "🔶",
                price: "400–900 EGP",
                description:
                    "Useful for football and fitness training."
            }

        ],

        medium: [

            {
                name: "Sports Backpack",
                emoji: "🎒",
                price: "1,200–2,500 EGP",
                description:
                    "Perfect for carrying sports equipment."
            },

            {
                name: "Football Boots",
                emoji: "👟",
                price: "1,500–3,000 EGP",
                description:
                    "A useful gift for a football player."
            },

            {
                name: "Team Jersey",
                emoji: "👕",
                price: "1,200–2,500 EGP",
                description:
                    "A great gift for a team supporter."
            },

            {
                name: "Training Kit",
                emoji: "🏋️",
                price: "1,500–2,800 EGP",
                description:
                    "Useful equipment for training."
            },

            {
                name: "Sports Bag",
                emoji: "👜",
                price: "1,500–2,700 EGP",
                description:
                    "A practical bag for sports equipment."
            }

        ],

        high: [

            {
                name: "Sports Watch",
                emoji: "⌚",
                price: "3,500+ EGP",
                description:
                    "Useful for tracking workouts and activity."
            },

            {
                name: "Premium Football Boots",
                emoji: "🥾",
                price: "5,000+ EGP",
                description:
                    "High-quality boots for serious players."
            },

            {
                name: "Fitness Tracker",
                emoji: "📊",
                price: "4,000+ EGP",
                description:
                    "Tracks exercise and daily activity."
            },

            {
                name: "Home Training Set",
                emoji: "🏠",
                price: "5,000+ EGP",
                description:
                    "A complete set for home workouts."
            },

            {
                name: "Exercise Bike",
                emoji: "🚴",
                price: "10,000+ EGP",
                description:
                    "A premium gift for training at home."
            }

        ]

    },


    gaming: {

        low: [

            {
                name: "Gaming Mouse",
                emoji: "🖱️",
                price: "700–1,000 EGP",
                description:
                    "A useful upgrade for a gaming setup."
            },

            {
                name: "Gaming Mouse Pad",
                emoji: "🟪",
                price: "400–800 EGP",
                description:
                    "A comfortable mouse pad for gaming."
            },

            {
                name: "Gaming Controller",
                emoji: "🎮",
                price: "800–1,000 EGP",
                description:
                    "A fun accessory for gaming."
            },

            {
                name: "Gaming LED Light",
                emoji: "💡",
                price: "500–900 EGP",
                description:
                    "Adds cool lighting to a gaming room."
            },

            {
                name: "Gaming Keycaps",
                emoji: "⌨️",
                price: "500–900 EGP",
                description:
                    "A colorful upgrade for a keyboard."
            }

        ],

        medium: [

            {
                name: "Gaming Headset",
                emoji: "🎧",
                price: "1,500–3,000 EGP",
                description:
                    "Great for games, voice chat, and music."
            },

            {
                name: "Gaming Keyboard",
                emoji: "⌨️",
                price: "2,000–3,000 EGP",
                description:
                    "A mechanical keyboard for gaming."
            },

            {
                name: "Gaming Chair",
                emoji: "🪑",
                price: "2,500–3,000 EGP",
                description:
                    "Comfortable for long gaming sessions."
            },

            {
                name: "Gaming Desk Accessories",
                emoji: "🕹️",
                price: "1,500–2,500 EGP",
                description:
                    "Useful accessories for a gaming setup."
            },

            {
                name: "Gaming Microphone",
                emoji: "🎙️",
                price: "1,800–3,000 EGP",
                description:
                    "Useful for streaming and voice chat."
            }

        ],

        high: [

            {
                name: "Gaming Monitor",
                emoji: "🖥️",
                price: "6,000+ EGP",
                description:
                    "A high-quality display for gaming."
            },

            {
                name: "Gaming Console",
                emoji: "🎮",
                price: "20,000+ EGP",
                description:
                    "A premium gift for a gamer."
            },

            {
                name: "Gaming PC",
                emoji: "🖥️",
                price: "30,000+ EGP",
                description:
                    "A powerful computer for gaming."
            },

            {
                name: "VR Headset",
                emoji: "🥽",
                price: "15,000+ EGP",
                description:
                    "An immersive gaming experience."
            },

            {
                name: "Gaming Laptop",
                emoji: "💻",
                price: "35,000+ EGP",
                description:
                    "A powerful portable gaming setup."
            }

        ]

    },


    fashion: {

        low: [

            {
                name: "Stylish Cap",
                emoji: "🧢",
                price: "400–800 EGP",
                description:
                    "A simple accessory that matches many styles."
            },

            {
                name: "Wallet",
                emoji: "👛",
                price: "500–1,000 EGP",
                description:
                    "A useful and classic everyday gift."
            },

            {
                name: "Scarf",
                emoji: "🧣",
                price: "400–900 EGP",
                description:
                    "A comfortable and stylish accessory."
            },

            {
                name: "Sunglasses",
                emoji: "🕶️",
                price: "600–1,000 EGP",
                description:
                    "A fashionable gift for everyday use."
            },

            {
                name: "Bracelet",
                emoji: "📿",
                price: "300–900 EGP",
                description:
                    "A simple accessory for a special occasion."
            }

        ],

        medium: [

            {
                name: "Classic Watch",
                emoji: "⌚",
                price: "1,500–3,000 EGP",
                description:
                    "A timeless gift for many occasions."
            },

            {
                name: "Sneakers",
                emoji: "👟",
                price: "1,500–3,000 EGP",
                description:
                    "A practical and stylish gift."
            },

            {
                name: "Handbag",
                emoji: "👜",
                price: "1,500–3,000 EGP",
                description:
                    "A useful accessory for everyday use."
            },

            {
                name: "Hoodie",
                emoji: "🧥",
                price: "1,200–2,500 EGP",
                description:
                    "A comfortable and stylish clothing gift."
            },

            {
                name: "Perfume",
                emoji: "🌸",
                price: "1,500–3,000 EGP",
                description:
                    "A classic gift for special occasions."
            }

        ],

        high: [

            {
                name: "Premium Jacket",
                emoji: "🧥",
                price: "4,000+ EGP",
                description:
                    "A premium clothing gift."
            },

            {
                name: "Designer Watch",
                emoji: "⌚",
                price: "5,000+ EGP",
                description:
                    "A stylish gift for a special occasion."
            },

            {
                name: "Premium Sneakers",
                emoji: "👟",
                price: "5,000+ EGP",
                description:
                    "High-quality shoes with a premium feel."
            },

            {
                name: "Leather Bag",
                emoji: "👜",
                price: "6,000+ EGP",
                description:
                    "A durable and elegant gift."
            },

            {
                name: "Luxury Perfume",
                emoji: "🌹",
                price: "5,000+ EGP",
                description:
                    "A special fragrance gift."
            }

        ]

    },


    books: {

        low: [

            {
                name: "Bestselling Book",
                emoji: "📖",
                price: "300–700 EGP",
                description:
                    "A thoughtful gift for someone who enjoys reading."
            },

            {
                name: "Notebook Set",
                emoji: "📓",
                price: "300–800 EGP",
                description:
                    "Useful for school, work, or journaling."
            },

            {
                name: "Book Light",
                emoji: "💡",
                price: "400–800 EGP",
                description:
                    "Useful for reading in different places."
            },

            {
                name: "Bookmark Set",
                emoji: "🔖",
                price: "200–500 EGP",
                description:
                    "A small but thoughtful gift for readers."
            },

            {
                name: "Journal",
                emoji: "📔",
                price: "400–900 EGP",
                description:
                    "A private place for ideas and memories."
            }

        ],

        medium: [

            {
                name: "Book Collection",
                emoji: "📚",
                price: "1,200–2,500 EGP",
                description:
                    "A collection they can enjoy over time."
            },

            {
                name: "Premium Journal",
                emoji: "📕",
                price: "1,200–2,000 EGP",
                description:
                    "A high-quality journal for daily writing."
            },

            {
                name: "Reading Lamp",
                emoji: "🛋️",
                price: "1,500–2,500 EGP",
                description:
                    "Creates a comfortable reading space."
            },

            {
                name: "Book Subscription",
                emoji: "📦",
                price: "1,500–3,000 EGP",
                description:
                    "A gift that brings new books over time."
            },

            {
                name: "Writing Set",
                emoji: "✒️",
                price: "1,000–2,500 EGP",
                description:
                    "A useful set for writers and students."
            }

        ],

        high: [

            {
                name: "E-Reader",
                emoji: "📱",
                price: "5,000+ EGP",
                description:
                    "A premium gift for reading anywhere."
            },

            {
                name: "Premium Book Collection",
                emoji: "📚",
                price: "5,000+ EGP",
                description:
                    "A special collection for a book lover."
            },

            {
                name: "Reading Chair",
                emoji: "🪑",
                price: "7,000+ EGP",
                description:
                    "A comfortable chair for long reading sessions."
            },

            {
                name: "Tablet for Reading",
                emoji: "📲",
                price: "8,000+ EGP",
                description:
                    "Useful for books, notes, and study."
            },

            {
                name: "Premium Fountain Pen",
                emoji: "🖊️",
                price: "4,000+ EGP",
                description:
                    "A special gift for someone who enjoys writing."
            }

        ]

    },


    art: {

        low: [

            {
                name: "Sketchbook Set",
                emoji: "🎨",
                price: "500–1,000 EGP",
                description:
                    "A creative set for drawing and sketching."
            },

            {
                name: "Color Pencil Set",
                emoji: "🖍️",
                price: "300–800 EGP",
                description:
                    "A colorful gift for creative projects."
            },

            {
                name: "Paint Brushes",
                emoji: "🖌️",
                price: "300–700 EGP",
                description:
                    "Useful tools for painting."
            },

            {
                name: "Canvas Set",
                emoji: "🖼️",
                price: "500–900 EGP",
                description:
                    "A good starting set for painting."
            },

            {
                name: "DIY Craft Kit",
                emoji: "✂️",
                price: "400–900 EGP",
                description:
                    "A fun gift for making creative projects."
            }

        ],

        medium: [

            {
                name: "Art Supply Kit",
                emoji: "🖌️",
                price: "1,500–3,000 EGP",
                description:
                    "A useful collection of art materials."
            },

            {
                name: "Acrylic Paint Set",
                emoji: "🎨",
                price: "1,200–2,500 EGP",
                description:
                    "A colorful set for painting."
            },

            {
                name: "Professional Sketch Set",
                emoji: "✏️",
                price: "1,500–2,800 EGP",
                description:
                    "Useful tools for detailed drawings."
            },

            {
                name: "Table Easel",
                emoji: "🖼️",
                price: "1,500–2,500 EGP",
                description:
                    "A practical stand for painting."
            },

            {
                name: "Craft Tool Set",
                emoji: "🧰",
                price: "1,200–2,500 EGP",
                description:
                    "Useful for many creative projects."
            }

        ],

        high: [

            {
                name: "Drawing Tablet",
                emoji: "✍️",
                price: "5,000+ EGP",
                description:
                    "A powerful tool for digital artists."
            },

            {
                name: "Professional Art Kit",
                emoji: "🎨",
                price: "6,000+ EGP",
                description:
                    "A complete collection for serious artists."
            },

            {
                name: "Large Easel",
                emoji: "🖼️",
                price: "5,000+ EGP",
                description:
                    "A premium easel for painting."
            },

            {
                name: "Digital Art Display",
                emoji: "🖥️",
                price: "10,000+ EGP",
                description:
                    "A professional display for digital art."
            },

            {
                name: "Camera",
                emoji: "📷",
                price: "12,000+ EGP",
                description:
                    "A creative gift for photography."
            }

        ]

    },


    music: {

        low: [

            {
                name: "Music Album",
                emoji: "💿",
                price: "400–900 EGP",
                description:
                    "A thoughtful gift for a music fan."
            },

            {
                name: "Music Poster",
                emoji: "🖼️",
                price: "300–700 EGP",
                description:
                    "A cool decoration for a music lover."
            },

            {
                name: "Earphones",
                emoji: "🎧",
                price: "400–900 EGP",
                description:
                    "Useful for listening to music anywhere."
            },

            {
                name: "Music Notebook",
                emoji: "🎼",
                price: "300–700 EGP",
                description:
                    "Useful for writing songs and music notes."
            },

            {
                name: "Mini Speaker",
                emoji: "🔊",
                price: "600–1,000 EGP",
                description:
                    "A small speaker for music anywhere."
            }

        ],

        medium: [

            {
                name: "Portable Speaker",
                emoji: "🔊",
                price: "1,500–3,000 EGP",
                description:
                    "A compact speaker for music anywhere."
            },

            {
                name: "Music Headphones",
                emoji: "🎧",
                price: "1,500–3,000 EGP",
                description:
                    "Comfortable headphones with good sound."
            },

            {
                name: "Mini Keyboard",
                emoji: "🎹",
                price: "2,000–3,000 EGP",
                description:
                    "A fun instrument for learning music."
            },

            {
                name: "Microphone",
                emoji: "🎙️",
                price: "1,500–3,000 EGP",
                description:
                    "Useful for singing and recording."
            },

            {
                name: "Music Lessons",
                emoji: "🎵",
                price: "1,500–3,000 EGP",
                description:
                    "A useful experience for learning music."
            }

        ],

        high: [

            {
                name: "Premium Headphones",
                emoji: "🎧",
                price: "5,000+ EGP",
                description:
                    "High-quality sound for music lovers."
            },

            {
                name: "Electric Guitar",
                emoji: "🎸",
                price: "10,000+ EGP",
                description:
                    "A special gift for someone who plays music."
            },

            {
                name: "Digital Piano",
                emoji: "🎹",
                price: "15,000+ EGP",
                description:
                    "A premium instrument for music practice."
            },

            {
                name: "Home Studio Kit",
                emoji: "🎙️",
                price: "12,000+ EGP",
                description:
                    "A complete setup for recording music."
            },

            {
                name: "Professional Speaker",
                emoji: "🔊",
                price: "8,000+ EGP",
                description:
                    "Powerful sound for music and events."
            }

        ]

    }

};


// =========================
// Current Results
// =========================

let currentGifts = [];


// =========================
// Shuffle Function
// =========================

function shuffleArray(array) {

    return [...array].sort(
        () => Math.random() - 0.5
    );

}


// =========================
// Show Gift Ideas
// =========================

function showGiftIdeas() {

    const age = ageInput.value;
    const occasion = occasionInput.value;
    const interest = interestInput.value;
    const budget = budgetInput.value;


    if (
        !age ||
        !occasion ||
        !interest ||
        !budget
    ) {

        alert(
            "Please complete all options!"
        );

        return;

    }


    const availableGifts =
        gifts[interest][budget];


    currentGifts =
        shuffleArray(
            availableGifts
        )
        .slice(0, 3);


    giftGrid.innerHTML = "";


    currentGifts.forEach(
        createGiftCard
    );


    resultsInfo.textContent =
        "3 new gift ideas picked for you";


    resultsSection.classList.add(
        "active"
    );


    resultsSection.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

}

// =========================
// Create Gift Card
// =========================

function createGiftCard(gift) {

    const card =
        document.createElement(
            "article"
        );


    card.className =
        "gift-card";


    card.innerHTML = `

        <div class="gift-image">

            ${gift.emoji}

        </div>


        <div class="gift-content">

            <h3>

                ${gift.name}

            </h3>


            <p>

                ${gift.description}

            </p>


            <div class="gift-bottom">

                <span class="gift-price">

                    ${gift.price}

                </span>


                <button
                    class="favorite-btn"
                    aria-label="Save gift">

                    🤍

                </button>

            </div>

        </div>

    `;


    const favoriteBtn =
        card.querySelector(
            ".favorite-btn"
        );


    favoriteBtn.addEventListener(
        "click",
        () => {

            favoriteBtn.textContent =

                favoriteBtn.textContent
                .trim() === "🤍"

                ? "❤️"

                : "🤍";

        }
    );


    giftGrid.appendChild(
        card
    );

}




// =========================
// Buttons
// =========================

findBtn.addEventListener(
    "click",
    showGiftIdeas
);


moreBtn.addEventListener(
    "click",
    showGiftIdeas
);


// =========================
// Dark Mode
// =========================

themeBtn.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "dark"
        );


        themeBtn.textContent =

            document.body.classList.contains(
                "dark"
            )

            ? "☀️"

            : "🌙";

    }
);

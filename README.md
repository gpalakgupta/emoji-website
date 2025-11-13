Emoji / Meme Search (web-test)

Simple meme / emoji search web app built with Vite + React + Tailwind CSS.
It fetches memes from an API and lets you search them by name.
----------------------------------------------------------------



What this project does?

API--> https://api.imgflip.com/get_memes.

1.Shows them in a nice grid using Tailwind CSS.

2.Lets the user type a search word to filter memes by their name.

3.Shows a searching/loading state and a message when no results match.

web-test/
├── public/
├── src/
│   ├── components/
│   │   └── EmojiCard.jsx      # card component to show each meme
│   ├── utils/
│   │   └── memeApi.js         # code that calls the API
│   ├── App.jsx                # main app (search + grid)
│   ├── main.jsx               # react entry
│   └── index.css              # tailwind imports
├── index.html
├── package.json
└── tailwind.config.js




How I built it?

1.Create the project (Vite + React)

->npm create vite@latest web-test -- --template react

->cd web-test

->Install dependencies

->npm install

->npm install axios

->Install Tailwind CSS and set it up:

->npm install -D tailwindcss postcss autoprefixer

->npx tailwindcss init -p

->Add ./index.html and ./src/**/*.{js,jsx} to tailwind.config.js content.

2.In src/index.css add:

@tailwind base;
@tailwind components;
@tailwind utilities;


3.Create API helper

src/utils/memeApi.js contains:

4.import axios from "axios";
    const BASE_URL = "https://api.imgflip.com/get_memes";
    export const fetchMemes = async () => {
    const res = await axios.get(BASE_URL);
    return res.data.data.memes;
    };


5.Create a reusable card component

    src/components/EmojiCard.jsx shows one meme (image + name).

    Build main app

    src/App.jsx:

6.Fetch memes on load with fetchMemes().

Save memes in state.

Add a search input.

Filter memes by meme.name.toLowerCase().includes(search.toLowerCase()).

Show results in a grid using Tailwind classes.

Show Loading... state and No memes found message.

7. Styling

Use Tailwind utility classes for layout, spacing, rounded corners, shadows and responsive grid.

Run the app

npm run dev

Open http://localhost:5173
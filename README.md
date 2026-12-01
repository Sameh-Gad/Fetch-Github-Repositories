# GitHub Repositories Viewer

Type a GitHub username and see their ten most-starred public repositories, using the public GitHub REST API.

A JavaScript practice project demonstrating asynchronous data fetching, GitHub REST API integration, and dynamic DOM updates.

## Features

- Search as you type (debounced) or with the button
- Shows name, link, stars, description, language, forks and watchers
- Cancels outdated requests, and handles unknown users and empty accounts
- Unauthenticated API calls are rate limited by GitHub (60 per hour per IP)

## Tech stack

HTML5 · CSS3 · JavaScript (Fetch API, AbortController)

## Run locally

No build step and no dependencies. Clone the repository and open `index.html`, or serve the folder:

```bash
git clone https://github.com/Sameh-Gad/Fetch-Github-Repositories.git
cd Fetch-Github-Repositories
python3 -m http.server 5500
```

Then open http://localhost:5500.

## Project structure

```text
Fetch-Github-Repositories/
├── index.html
├── main.js      # fetching and rendering
└── style.css
```

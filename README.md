# Advice Generator App

Frontend Mentor challenge solution. React application fetching random quotes from Advice Slip JSON API.

## Tech Stack

* React 19
* Vite
* SCSS
* JavaScript ES6+

## Features

* Fetches random advice quotes via API.
* Bypasses strict API cache layers using timestamp query parameter (`Date.now()`).
* Clean component separation (`Header`, `Main`, `Footer`).
* Uses Frontend Mentor design assets.

## Local Development

1. Clone repository.
2. Install dependencies:
```bash
npm install

```


3. Start development server:
```bash
npm run dev

```



## Project Structure

```text
src/
├── advice-generator-app-main/ # Frontend Mentor assets (images, design)
├── components/
│   ├── Footer.jsx             # API fetch logic and trigger button
│   ├── Header.jsx             # Displays advice ID
│   └── Main.jsx               # Displays advice text
├── styles/                    # SCSS styling files
├── App.jsx                    # Root component, manages state
└── main.jsx                   # Vite entry point

```
# FinVoice

A React + Vite app with Tailwind CSS, Framer Motion, and Zustand for a modern finance assistant UI. Includes animated 3D tilt cards and dark mode.

## Features
- 3D UI: reusable Tilt3D wrapper with subtle glare and depth
- Dashboard insights with animated cards
- Profile and History pages with 3D cards and perspective grids
- Dark mode with persisted preference
- Client-side routing (Dashboard, Profile, History, Help)

## Tech Stack
- React 19, Vite 7
- Tailwind CSS 4, tailwind-merge, class-variance-authority
- Framer Motion
- React Router
- Zustand state store

## Getting Started
1. Install dependencies:
   ```sh
   npm install
   ```
2. Start the dev server:
   ```sh
   npm run dev
   ```
   Open the URL shown in the terminal.
3. Routes:
   - `/` – Dashboard
   - `/profile` – Profile (3D cards)
   - `/history` – Conversation history (3D cards)
   - `/help` – Help

## Build
```sh
npm run build
npm run preview
```

## Production Hosting (SPA routing)
When hosting the built `dist` folder behind any server, enable SPA fallback so deep links like `/profile` resolve to `index.html`.

Example (Flask):
```python
from flask import Flask, send_from_directory
import os

app = Flask(__name__, static_folder='../dist', static_url_path='/')

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    full_path = os.path.join(app.static_folder, path)
    if path and os.path.exists(full_path):
        return send_from_directory(app.static_folder, path)
    return send_from_directory(app.static_folder, 'index.html')
```

## 3D UI Usage
Wrap any card/content with the Tilt3D component:
```jsx
import Tilt3D from './src/components/ui/Tilt3D'

<Tilt3D hoverZ={12}>
  {/* your card/content */}
</Tilt3D>
```

## Scripts
- `npm run dev` – start dev server
- `npm run build` – production build
- `npm run preview` – preview built app
- `npm run lint` – run ESLint

## Notes
- If serving via a backend, be sure static files point to the built `dist` directory and unknown routes fall back to `index.html`.

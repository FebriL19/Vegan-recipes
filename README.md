## Vegan Recipes - Clone and Run

This is a simple Next.js app that serves recipes from a local JSON file.

### Prerequisites
- Node.js >= 18.18.0
- npm (comes with Node.js)

### Quickstart
```bash
git clone https://github.com/<your-username>/Vegen-Recipes.git
cd Vegen-Recipes
npm install
npm run dev
```

Then open `http://localhost:3000`.

### Build and run production
```bash
npm run build
npm start
```

### Notes
- The API route `GET /api/recipes` reads from `_data/db.json` and is configured to run on the Node.js runtime so filesystem access works locally and in most hosts.
- Images are served from `public/img/` and referenced by name in the JSON.

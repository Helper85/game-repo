# PlayJoy Arcade

Kids Playlearning web arcade inspired by the playful educational mini-games on **@LingokidsGames** (ages 2–8). Built with zero external runtime dependencies so it works smoothly on **iPhone Safari**, iPad, Android, and Desktop browsers.

## Included Mini-Games & Features
- **Mini-Games Shuffle**: 3 rapid-fire micro-challenges with visual timers and English voice prompts
- **Pizza Maker**: Roll dough, spread sauce, count & add requested toppings, bake, slice, and serve
- **Shape & Color Sort**: Drag-and-drop (or tap-to-match) color sorting and shape silhouette puzzles
- **Fruit Runner**: 60fps side-scrolling runner with jump/double-jump and fruit vocabulary goals
- **Catch & Count**: Drag or tap to catch target colors, count fruits aloud, and dodge silly obstacles
- **Memory Match**: Flipping card pairs across Animals, Space, and Music/Sports decks
- **Brush & Shine**: Interactive tooth-brushing and hand-washing routine games
- **Star Jar, Sticker Book & Parent Center**: Collect stars to unlock 24 stickers for 3 interactive scenes, plus a hold-to-unlock Parent Progress Center

## Running Locally
Serve the root folder with any static HTTP server (needed for ES modules):

```bash
npx serve .
```

Or using Python:

```bash
python -m http.server 8080
```

## Deploying for iPhone / Mobile (Including Private Repos)
- **Private Repo (Recommended)**: Connect this repository to **Cloudflare Pages**, **Vercel**, or **Netlify** (free tiers support private GitHub repositories), then open the generated HTTPS URL in iPhone Safari and tap **Share → Add to Home Screen**.
- **Public Repo**: Switch repository visibility to Public and enable **Settings → Pages → Deploy from a branch (`main`)**.

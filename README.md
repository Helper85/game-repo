# PlayJoy Arcade

Kids Playlearning web arcade inspired by **@LingokidsGames** (ages 2–8). Built with zero external runtime dependencies so it runs smoothly on **iPhone Safari**, iPad, Android, and Desktop browsers with cheerful Web Audio music, sound effects, and English voice prompts.

## Included Mini-Games (10 Games + Shuffle)
- **Mini-Games Shuffle**: 3 rapid-fire micro-challenges (Listen & Tap, Rainbow Bubble Pop, Quick Count)
- **Dentist Visit**: 5-stage dental clinic adventure (Brush teeth, X-Ray scan, Vacuum silly germs, Fill cavity, Shape braces)
- **Animal Stack**: 2D physics balance stacker on the farm haystack with animal sounds and wobble physics
- **Rainbow Piano**: 8-key C–C rainbow piano & xylophone with 3 guided melodies, 4 instruments, and dancing buddy
- **Robot Maker**: 4-stage tech workshop (Build head/body/arms/legs, paint & stickers, charge battery, dance finale)
- **Pizza Maker**: Roll dough, spread sauce, count & add requested toppings, bake, slice, and serve
- **Shape & Color Sort**: Drag-and-drop (or tap-to-match) color sorting and house/rocket/turtle tangrams
- **Fruit Runner**: 60fps side-scrolling runner with double-jump and fruit vocabulary goals
- **Catch & Count**: Drag or tap to catch target colors, count fruits aloud, and dodge silly obstacles
- **Memory Match**: Flipping card pairs across Animals, Space, and Music/Sports decks
- **Brush & Shine**: Cozy bathroom tooth-brushing, rinsing, and hand-washing habit routines
- **Star Jar, Sticker Book & Parent Center**: Collect stars to unlock 24 stickers for 3 interactive scenes, plus a hold-to-unlock Parent Progress Center with Sound, English Voice, and BGM music switches

## Running Locally
Serve the root folder with any static HTTP server (needed for ES modules):

```bash
npx serve .
```

Or using Python:

```bash
python -m http.server 8080
```

## Deploying for iPhone / Mobile
- **GitHub Pages (Public Repo)**: Enable **Settings → Pages → Deploy from a branch (`main` / `/ (root)`)**, then open the generated URL in iPhone Safari and tap **Share → Add to Home Screen**.
- **Cloudflare Pages / Vercel (Private or Public)**: Connect the repository with default static settings (`/` root, no build step).

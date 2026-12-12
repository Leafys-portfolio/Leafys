# Leafy · green bio page 🍃

A snap-scrolling bio site with three pages (**Profile → Servers → Bot**) and a bottom dock to switch between them.

- **Profile:** a bento layout with your card (orbiting leaves, typed roles, live status), plus boxes for about me, a clock dial, what you're doing right now (Spotify/game), a vinyl music player, and where you work.
- **Background:** falling leaves that dodge your mouse, fireflies, a soft aurora glow and film grain. Clicking pops out leaves, and tiny leaves follow your cursor.
- **Enter screen:** a sprout grows. Tapping it bursts leaves and starts the music.

## Customize
**Everything is in `config.js`**: text, buttons, widgets, servers, bot, colours, fonts, sizes, background, every animation, and the cursor effects. Every setting has a note next to it.
The only things in `index.html` you might edit are the link-preview lines at the top (what Discord shows when you paste your link).

## Files
| File | What it is |
|---|---|
| `index.html` | the page (don't edit, except the preview lines at the top) |
| `config.js` | **all your settings** |
| `music/` | your mp3 files |
| `og.jpg` | the link-preview picture (1200×630) |
| `oembed.json` | the author line in the link preview |
| `.github/workflows/static.yml` | publishes to GitHub Pages automatically |

## Live Discord (Lanyard)
Stay in **discord.gg/lanyard**. Your avatar, decoration, status, custom status, Spotify and games update live.

## Music
Upload an mp3 to `music/` (for example `music/sunset.mp3`) and list it in `config.js` → `music.tracks`. If a file is missing, the player hides itself.

## Servers
Add `{ invite: 'CODE', role: 'Your role' }` to `servers.list`. Use **never-expire** invites. Server banners show automatically if the server has one.

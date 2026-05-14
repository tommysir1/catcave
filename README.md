# CatCave

CatCave is a cozy cat discovery prototype built as a zero-dependency static web app.

## Run

```bash
npm start
```

Open:

```text
http://localhost:4173
```

## Pages

- `/` - homepage with category cards, search, sample profiles, and hero art
- `/type/tuxedo` - category page pattern
- `/type/playful` - personality category pattern
- `/type/picky-eater` - habit category pattern
- `/cat/panda` - individual cat profile page pattern
- `/submit` - add-my-cat form with profile preview and suggested category

## Files

- `index.html` - app shell
- `styles.css` - visual system and responsive layout
- `app.js` - data, routing, rendering, search, and theme toggle
- `server.js` - tiny local server with route fallback
- `assets/catcave-hero.png` - generated CatCave hero image

## Deploy

This project can be deployed as a static site on Vercel.

The `vercel.json` file keeps client-side routes such as `/submit`, `/type/shy`, and `/cat/panda` working after refresh.

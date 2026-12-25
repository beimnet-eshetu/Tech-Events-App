# Campus Tech Events

A React + Vite + React Router app for university tech events.

## Run it

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Routes

| Path          | Page                |
| ------------- | ------------------- |
| `/`           | Event list          |
| `/events/:id` | Event details       |
| `/create`     | Create event form   |
| `/about`      | About               |
| `*`           | 404                 |

## Trying the UI states

| State   | How                                                     |
| ------- | ------------------------------------------------------- |
| Loading | Throttle the network in DevTools and reload             |
| Error   | Open `/?demo=error`                                     |
| Empty   | Open `/?demo=empty` (with no events of your own saved)  |

After `?demo=error`, click **Events** to drop the query string, then **Try again**.

## Notes

- Seed events: six posts are fetched from JSONPlaceholder and mapped onto
  `src/data/seedEvents.js`. The sixth event (Git & GitHub) is an addition.
- Events you create are saved in this browser's `localStorage`, so their links
  still work after a refresh. Other people and devices will not see them.
  To clear them, delete the `campus-tech-events:created` key.
- The form has no time field, so new events show "To be announced".
- Deploying: configure your host to serve `index.html` for unknown paths,
  otherwise refreshing `/events/1` returns the host's own 404.

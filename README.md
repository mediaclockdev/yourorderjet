# Your Order Jet

Admin portal screens for setting up a restaurant: profile, location, website, cuisine, pickup, table reservation, on-premise ordering, opening hours, scheduled orders, pricing & taxes and the menu. Built with Next.js and Tailwind CSS.

There is no backend. State is kept in memory only and is lost on reload.

```bash
npm install
npm run dev    # http://localhost:3000
npm run lint
npm run build
npm test       # Playwright end-to-end tests
```

The tests use the installed Google Chrome. To use another Chromium browser, set `CHROME_PATH` to its executable.

## Structure

- `components/ui/`: controls shared by several screens. Reuse these first.
- `app/setup/_components/`: the header, icon rail and sidebar. Add new screens to `steps.ts`.
- `app/setup/<screen>/_components/`: parts used by one screen only.

# fratura

A Wikipedia crawler that thinks out loud. It starts with a seed word, fetches all linked articles from that Wikipedia page, prints them one by one, then picks one at random and repeats — indefinitely.

The intent is not to find anything. It is to drift.

Originally created for an exhibition in Rio de Janeiro, where it was projected onto the roof of the venue.

## Structure

- `server.ts` — Bun HTTP server. Serves static files and proxies Wikipedia's JSON API at `/api/wiki?word=`. Shuffles and caps results to 50 links per call.
- `wikibot.js` — Frontend logic. Vanilla JS. Manages the recursive fetch-and-display loop, link fade-ins, and scroll behavior.
- `index.html` — Single `<p id="box">` where everything lands.

## Behavior

Begins with one of: `structure, essence, set, composition, complex, construction, correlation, totality, idea, organism, system`.

For each word it visits, it renders the linked Wikipedia articles as clickable links. When done, it picks one at random and goes there. If a page has no links, it restarts from the seed list.

It never stops.

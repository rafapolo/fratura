import { file, serve } from "bun";

const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

async function fetchWikiLinks(word: string): Promise<string[]> {
  const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(word)}&prop=links&pllimit=500&plnamespace=0&format=json`;
  const res = await fetch(url, {
    headers: { "User-Agent": "WikiBot/2.0 (fratura.org)" },
  });
  const data: any = await res.json();
  const pages = data?.query?.pages ?? {};
  const links: string[] = [];
  for (const page of Object.values(pages) as any[]) {
    if (Array.isArray(page.links)) {
      links.push(...page.links.map((l: any) => l.title as string));
    }
  }
  return shuffle(links).slice(0, 50);
}

const staticFiles: Record<string, string> = {
  "/": "./index.html",
  "/index.html": "./index.html",
  "/wikibot.js": "./wikibot.js",
  "/wikibot.png": "./wikibot.png",
};

const server = serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);

    if (url.pathname === "/api/wiki") {
      const word = url.searchParams.get("word")?.trim();
      if (!word) return new Response("", { headers: { "Content-Type": "text/plain" } });
      try {
        const links = await fetchWikiLinks(word);
        return new Response(links.join(", "), {
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        });
      } catch {
        return new Response("", { status: 500 });
      }
    }

    const filePath = staticFiles[url.pathname];
    if (filePath) return new Response(file(filePath));

    return new Response("Not found", { status: 404 });
  },
});

console.log(`WikiBot running at http://localhost:${server.port}`);

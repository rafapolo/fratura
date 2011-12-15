const box = document.getElementById('box');

const any = (arr) => arr[Math.floor(Math.random() * arr.length)];
const scrollDown = () => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });

const beginWords = 'structure,essence,set,composition,complex,construction,correlation,totality,idea,organism,system'.split(',');
const adjectives = 'great,cool,nice,incredible,fabulous,interesting,amazing'.split(',');

function append(html) {
  box.insertAdjacentHTML('beforeend', html);
}

function fadeIn(el) {
  el.style.opacity = '0';
  el.style.transition = 'opacity 0.6s';
  requestAnimationFrame(() => requestAnimationFrame(() => { el.style.opacity = '1'; }));
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

async function fetchWikiLinks(word) {
  const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(word)}&prop=links&pllimit=500&plnamespace=0&format=json&origin=*`;
  const res = await fetch(url);
  const data = await res.json();
  const pages = data?.query?.pages ?? {};
  const links = [];
  for (const page of Object.values(pages)) {
    if (Array.isArray(page.links)) links.push(...page.links.map(l => l.title));
  }
  return shuffle(links).slice(0, 50);
}

async function visit(word) {
  try {
    const wikis = await fetchWikiLinks(word);

    if (wikis.length < 2) {
      setTimeout(() => {
        const again = any(beginWords);
        append(`Not interesting. Restarting with ${again}.<br/>`);
        scrollDown();
        setTimeout(() => visit(again), 3000);
      }, 3000);
      return;
    }

    wikis.forEach((wiki, i) => {
      setTimeout(() => {
        const a = document.createElement('a');
        a.href = `https://en.wikipedia.org/wiki/${encodeURIComponent(wiki)}`;
        a.target = '_blank';
        a.textContent = wiki;
        fadeIn(a);
        box.appendChild(a);
        box.insertAdjacentHTML('beforeend', i < wikis.length - 1 ? ', ' : '.<br>');
        scrollDown();
      }, i * 80);
    });

    const delay = wikis.length * 80 + 1800;
    setTimeout(() => {
      const next = any(wikis);
      append(`<br>${next} sounds ${any(adjectives)}, let's visit.<br/>`);
      scrollDown();
      setTimeout(() => visit(next), 3000);
    }, delay);

  } catch {
    setTimeout(() => visit(word), 5000);
  }
}

const first = any(beginWords);
append(`What can I get about ${first}?<br/>`);
visit(first);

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

async function visit(word) {
  try {
    const res = await fetch(`/api/wiki?word=${encodeURIComponent(word)}`);
    const text = (await res.text()).trim();
    const wikis = text ? text.split(', ').filter(Boolean) : [];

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

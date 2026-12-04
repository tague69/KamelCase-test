// Les souvenirs s'effacent : chaque oeuvre perd 5% de mémoire toutes les 4 s.
let DATA, memoire = {};
const main = document.getElementById('main'), nav = document.getElementById('nav');

fetch('data.json').then(r => r.json()).then(d => {
  DATA = d; d.works.forEach(w => memoire[w.id] = 100);
  window.addEventListener('hashchange', route); route();
  setInterval(effacer, 4000);
});

function route() {
  const salle = location.hash.slice(1) || 'accueil';
  nav.innerHTML = DATA.rooms.map(r =>
    `<a href="#${r.id}" ${r.id === salle ? 'aria-current="page"' : ''}>${r.icon} ${r.name}</a>`).join('');
  salle === 'accueil' ? accueil() : afficherSalle(salle);
  main.focus();
}

function accueil() {
  const tri = [...DATA.works].sort((a, b) => a.year - b.year);
  main.innerHTML = `<section class="hero"><h2>Vous revenez de 2046.</h2>
  <p>Vous avez vu le futur, mais vos souvenirs s'effacent déjà. Visitez les salles et restaurez chaque œuvre avant qu'elle ne disparaisse.</p>
  <p><a href="#${DATA.rooms[0].id}"><button>Entrer dans le musée</button></a></p></section>
  <h2>Frise 2006 à 2046</h2>
  <ol class="frise">${tri.map(w => `<li><b>${w.year}</b><br><a href="#${w.room}">${w.title}</a></li>`).join('')}</ol>`;
}

function afficherSalle(id) {
  const r = DATA.rooms.find(x => x.id === id);
  if (!r) return location.hash = '#accueil';
  const oeuvres = DATA.works.filter(w => w.room === id);
  main.innerHTML = `<h2>${r.icon} ${r.name}</h2><p>${r.intro}</p>
  <div class="oeuvres">${oeuvres.map(carte).join('')}</div>`;
  main.querySelectorAll('[data-restaurer]').forEach(b =>
    b.onclick = () => { memoire[b.dataset.restaurer] = 100; majFloutage(); });
}

function carte(w) {
  return `<article class="oeuvre" data-id="${w.id}">
  <div class="contenu"><span class="annee">${w.year}</span><h3>${w.title}</h3>
  <p>${w.text}</p><p><em>${w.anecdote}</em></p></div>
  <div class="niveau" role="img" aria-label="Mémoire"><i></i></div>
  <button data-restaurer="${w.id}">Restaurer ce souvenir</button></article>`;
}

function effacer() {
  for (const id in memoire) memoire[id] = Math.max(10, memoire[id] - 5);
  majFloutage();
}

function majFloutage() {
  document.querySelectorAll('.oeuvre').forEach(el => {
    const m = memoire[el.dataset.id];
    el.querySelector('.contenu').style.filter = `blur(${(100 - m) / 15}px) grayscale(${(100 - m) / 100})`;
    el.querySelector('.niveau i').style.width = m + '%';
  });
}

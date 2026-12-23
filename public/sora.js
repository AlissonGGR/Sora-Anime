const $ = (s) => document.querySelector(s),
  main = $("main"),
  input = $("input");
const paths = {
  play: "M6 4L20 12 6 20Z",
  save: "M6 3h12v18l-6-4-6 4Z",
  moon: "M21 14A9 9 0 0 1 10 3 9 9 0 1 0 21 14Z",
  sun: "M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
  star: "M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z",
};
const icon = (k) =>
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
  paths[k] +
  '" fill="' +
  (k === "play" ? "currentColor" : "none") +
  '"/></svg>';
let db = { saved: [], times: {}, dark: false };
try {
  Object.assign(db, JSON.parse(localStorage.getItem("sora.v1")));
} catch {}
function persist() {
  try {
    localStorage.setItem("sora.v1", JSON.stringify(db));
  } catch {}
}
function theme() {
  document.documentElement.classList.toggle("dark", db.dark);
  $("#theme").innerHTML = icon(db.dark ? "sun" : "moon");
  $("#theme").ariaLabel = db.dark ? "Ativar tema claro" : "Ativar tema escuro";
}
theme();
$("#theme").onclick = () => {
  db.dark = !db.dark;
  theme();
  persist();
};
let ids = series.map((_, i) => i),
  latest = [1, 3, 2, 5, 0, 4],
  slide = 0,
  page = 0,
  genre = "",
  year = "",
  order = "",
  letter = "";
const url = (i, j) => (j == null ? "#serie/" + i : "#assistir/" + i + "/" + j);
const art = (i, body = "") => `<span class="art a${i}">${body}</span>`;
function save(i, full = false) {
  const active = db.saved.includes(i),
    action = active ? "Remover da lista" : "Adicionar à lista";
  return `<button class="${full ? "btn" : "save"}" data-save="${i}" aria-label="${action} · ${series[i][0]}" aria-pressed="${active}" title="${action}">${icon("save")}${full ? (active ? "Na lista" : "Minha lista") : ""}</button>`;
}
function hero(i, detail = false) {
  const [name, g, y, desc, eps] = series[i],
    resume = eps.findIndex(
      (e, j) => db.times[i + "-" + j] > 0 && db.times[i + "-" + j] < 15,
    );
  return `<section class="hero">${art(i)}<div class="copy"><div class="tag">${icon("star")}${detail ? "Série original" : "Destaque da semana"}</div>
 <h1><a href="${url(i)}">${name}</a></h1><div class="meta">${g} · ${y} · ${eps.length} episódios</div><p>${desc}</p>
 <div class="actions"><a class="btn primary" href="${url(i, Math.max(0, resume))}">${icon("play")}${resume >= 0 ? "Continuar" : "Assistir agora"}</a>${save(i, true)}</div></div>
 ${detail ? "" : '<div class="dots">' + ids.map((n) => `<button data-slide="${n}" class="${n === i ? "on" : ""}" aria-label="Destacar ${series[n][0]}"></button>`).join("") + "</div>"}</section>`;
}
const bar = (i, j) =>
  `<span class="progress" style="width:${(db.times[i + "-" + j] || 0) * 6.25}%"></span>`;
function card(i, j) {
  const [name, g, y, , eps] = series[i],
    ep = j != null;
  return `<article class="card"><a href="${url(i, j)}">${art(i, ep ? `<span class="badge">EP 0${j + 1}</span><span class="time">0:16</span>${bar(i, j)}` : "")}<h3>${name}</h3></a>${save(i)}
 <small>${ep ? eps[j][0] : g + " · " + y}</small></article>`;
}
function grid(items) {
  return '<div class="grid">' + items.join("") + "</div>";
}
function heading(title, link, label = "Ver todos") {
  return `<div class="row"><h2>${title}</h2>${link ? `<a class="more" href="#${link}">${label} →</a>` : ""}</div>`;
}
function home() {
  const ongoing = Object.keys(db.times)
    .filter((k) => db.times[k] > 0 && db.times[k] < 15)
    .reverse();
  return (
    hero(slide) +
    heading("Últimos episódios", "episodios") +
    grid(latest.slice(0, 4).map((i) => card(i, 1))) +
    (ongoing.length
      ? heading("Continuar assistindo") +
        grid(ongoing.map((k) => card(...k.split("-").map(Number))))
      : "") +
    heading("Explorar animes", "catalogo") +
    grid([5, 4, 0, 1].map((i) => card(i)))
  );
}
function episode(i, j, active = false) {
  return `<a class="episode" href="${url(i, j)}" ${active ? 'aria-current="page"' : ""}>${art(i, bar(i, j))}<div><small>${active ? "Em reprodução" : "Episódio 0" + (j + 1)} · 0:16</small><h3>${series[i][4][j][0]}</h3></div><span class="round">${icon("play")}</span></a>`;
}
const crumb = (name, link = "#catalogo") =>
  `<div class="crumb"><a href="${link}">← ${name}</a></div>`;
function detail(i) {
  return (
    crumb("Todos os animes") +
    hero(i, true) +
    heading("Temporada 1") +
    series[i][4].map((_, j) => episode(i, j)).join("") +
    heading("Veja também") +
    grid(
      ids
        .filter((n) => n !== i)
        .slice(0, 4)
        .map((n) => card(n)),
    )
  );
}
function watch(i, j) {
  const [name, , , , eps] = series[i],
    [title, ...lines] = eps[j],
    key = i + "-" + j;
  const media = window.clips?.[key] || "videos/" + key + ".mp4";
  main.innerHTML =
    crumb(name, url(i)) +
    `<div class="watch"><section><video playsinline controls autoplay src="${media}" aria-label="${title}"></video>
 <div class="row"><a href="${url(i)}">${name}</a>${save(i, true)}</div><h1>EP 0${j + 1} · ${title}</h1><div class="actions">
 ${j > 0 ? `<a class="btn" href="${url(i, j - 1)}">← Anterior</a>` : ""}<a class="btn" href="${url(i)}">Todos os episódios</a>
 ${j + 1 < eps.length ? `<a class="btn primary" href="${url(i, j + 1)}">Próximo →</a>` : '<a class="btn primary" href="#catalogo">Explorar animes</a>'}</div>
 <details><summary>Ler a história</summary><p>${lines.join(" ")}</p></details></section>
 <aside><h2>Temporada 1</h2>${eps.map((_, n) => episode(i, n, n === j)).join("")}</aside></div>`;
  const v = $("video"),
    t = db.times[key] || 0;
  v.onloadedmetadata = () => {
    if (t > 0 && t < 15) v.currentTime = t;
  };
  v.ontimeupdate = () => {
    const n = Math.floor(v.currentTime);
    if (!n || n === db.times[key]) return;
    delete db.times[key];
    db.times[key] = n;
    persist();
  };
  v.onerror = () =>
    v.insertAdjacentHTML(
      "afterend",
      "<p>Não foi possível abrir o vídeo. A história está disponível abaixo.</p>",
    );
}
const norm = (s) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
function select(key, label, values) {
  return `<select aria-label="${label}" data-filter="${key}"><option value="">${label}</option>${values.map((x) => "<option>" + x + "</option>").join("")}</select>`;
}
function catalog(route) {
  const saved = route === "lista",
    episodes = route === "episodios",
    search = route === "busca";
  main.innerHTML = `<h2>${saved ? "Minha lista" : episodes ? "Episódios" : search ? "Resultados da busca" : "Animes"}</h2>
 <div class="filters">${select("g", "Gênero", [...new Set(series.map((s) => s[1]))])}${select("y", "Ano", [2026, 2025, 2024])}${select("l", "Inicial", [...new Set(series.map((s) => s[0][0]))].sort())}${select("o", "Ordenar", ["A–Z", "Mais recentes"])}</div><div id="results"></div>`;
  const filters = main.querySelectorAll("select");
  filters.forEach((f, i) => {
    f.value = [genre, year, letter, order][i];
    f.onchange = () => {
      [genre, year, letter, order] = Array.from(filters, (x) => x.value);
      page = 0;
      results();
    };
  });
  function results() {
    let list = (saved ? db.saved : latest).filter((i) => {
      const [n, g, y, d] = series[i];
      return (
        (!genre || genre === g) &&
        (!year || +year === y) &&
        (!letter || n.startsWith(letter)) &&
        (!search ||
          norm(n + " " + g + " " + d).includes(norm(input.value.trim())))
      );
    });
    if (order === "A–Z")
      list.sort((a, b) => series[a][0].localeCompare(series[b][0], "pt"));
    if (order === "Mais recentes")
      list.sort((a, b) => series[b][2] - series[a][2]);
    let items = episodes
      ? [1, 0].flatMap((j) => list.map((i) => card(i, j)))
      : list.map((i) => card(i));
    let pages = Math.ceil(items.length / 8);
    $("#results").innerHTML = items.length
      ? grid(items.slice(page * 8, page * 8 + 8)) +
        (pages > 1
          ? '<div class="pager">' +
            Array.from(
              { length: pages },
              (_, n) =>
                `<button class="round ${page === n ? "on" : ""}" data-page="${n}">${n + 1}</button>`,
            ).join("") +
            "</div>"
          : "")
      : `<div class="empty"><h3>${saved && !db.saved.length ? "Sua lista está vazia" : "Nenhum resultado"}</h3><p>${saved && !db.saved.length ? "Use o marcador na capa de um anime para salvá-lo." : "Tente outro termo ou limpe os filtros."}</p><button class="btn primary" data-reset>Explorar animes</button></div>`;
  }
  results();
}
function render(reset = true) {
  const [route, a, b] = location.hash.slice(1).split("/"),
    i = Number(a),
    j = Number(b);
  if (reset) {
    page = 0;
    genre = year = letter = order = "";
    scrollTo(0, 0);
  }
  document.querySelectorAll("nav a").forEach((a) => {
    if (a.hash === "#" + (route || "inicio"))
      a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  if (route === "busca") {
    try {
      input.value = decodeURIComponent(a || "");
    } catch {
      input.value = "";
    }
  } else input.value = "";
  if (["lista", "catalogo", "episodios", "busca"].includes(route))
    catalog(route);
  else if (route === "serie" && series[i]) main.innerHTML = detail(i);
  else if (route === "assistir" && series[i]?.[4][j]) watch(i, j);
  else main.innerHTML = home();
  document.title =
    (main.querySelector("h1,h2")?.textContent || "Animes") + " · Sora";
}
main.onclick = (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const d = btn.dataset;
  if ("slide" in d) {
    slide = +d.slide;
    $(".hero").outerHTML = hero(slide);
  }
  if ("save" in d) {
    let i = +d.save;
    db.saved = db.saved.includes(i)
      ? db.saved.filter((n) => n !== i)
      : [i, ...db.saved];
    persist();
    if (location.hash === "#lista") render(false);
    else
      document
        .querySelectorAll('[data-save="' + i + '"]')
        .forEach((b) => (b.outerHTML = save(i, b.classList.contains("btn"))));
  }
  if ("page" in d) {
    page = +d.page;
    render(false);
    scrollTo(0, 0);
  }
  if ("reset" in d) {
    location.hash = "catalogo";
    render();
  }
};
$("form").onsubmit = (e) => {
  e.preventDefault();
  location.hash = "busca/" + encodeURIComponent(input.value.trim());
  render();
};
input.oninput = () => {
  history.replaceState(null, "", "#busca/" + encodeURIComponent(input.value));
  render();
};
window.onhashchange = () => render();
render();

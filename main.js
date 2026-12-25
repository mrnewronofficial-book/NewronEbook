/* =====================================================
   main.js - BOOKS list se cards banata hai.
   Is file me kuch badalne ki zarurat nahi.
   ===================================================== */

const grid = document.getElementById("bookGrid");
const countEl = document.getElementById("bookCount");

// Text ko safe banata hai (HTML injection se bachne ke liye)
function esc(text) {
  const d = document.createElement("div");
  d.textContent = text ?? "";
  return d.innerHTML;
}

function createCard(book, index) {
  const card = document.createElement("article");
  card.className = "card";
  card.style.setProperty("--i", index);
  
  /* ---------- Price aur offer ---------- */
  const price = Number(book.price).toLocaleString("en-IN");
  const hasOffer = Number(book.oldPrice) > Number(book.price);
  const oldPrice = hasOffer ? Number(book.oldPrice).toLocaleString("en-IN") : "";
  const off = hasOffer ? Math.round((1 - book.price / book.oldPrice) * 100) : 0;
  
  /* ---------- Language badge (neeche-right) ---------- */
  const badge = book.language ?
    `<div class="badge"><span>${esc(book.language)}</span><small>Language</small></div>` :
    "";
  
  /* ---------- Category tag (upar-left) ---------- */
  const tag = book.category ?
    `<span class="tag" title="${esc(book.category)}">${esc(book.category)}</span>` :
    "";
  
  /* ---------- Card ka HTML ---------- */
  card.innerHTML = `
  ${tag}
  
  <div class="cover">
      <div class="skeleton"></div>
      <img src="${esc(book.image)}" alt="${esc(book.title)}" loading="lazy">
      ${badge}
    </div>

    <h3 class="title">${esc(book.title)}</h3>
    <div class="price-row">
      <p class="price">₹${price} <span>eBook</span></p>
      ${hasOffer ? `<s class="old">₹${oldPrice}</s><span class="off">${off}% off</span>` : ""}
    </div>
    <a class="buy" href="${esc(book.buyLink)}" target="_blank" rel="noopener noreferrer"
       aria-label="${esc(book.title)} kharidein">Buy</a>
  `;
  
  /* ---------- Image smooth fade-in ---------- */
  
  /* ---------- Image Skeleton Loader ---------- */
  const img = card.querySelector(".cover img");
  const cover = card.querySelector(".cover");
  const skeleton = cover.querySelector(".skeleton");

  const showImg = () => {
    img.classList.add("loaded");
    skeleton.classList.add("hide");
  };

  const imageError = () => {
    skeleton.classList.add("hide");
    cover.classList.add("no-img");
    img.replaceWith(
      Object.assign(document.createElement("span"), {
        textContent: book.title
      })
    );
  };

  if (img.complete) {
    if (img.naturalWidth > 0) showImg();
    else imageError();
  } else {
    img.addEventListener("load", showImg, { once: true });
    img.addEventListener("error", imageError, { once: true });
  }

  
  return card;
}

/* ===================== SEARCH + RENDER ===================== */
const input = document.getElementById("searchInput");
const clearBtn = document.getElementById("searchClear");
const suggestBox = document.getElementById("suggestList");
const searchWrap = document.getElementById("search");
const sentinel = document.getElementById("searchSentinel");

let firstRender = true;
let searching = false;
let hits = [];          // [{ t: "text", h: true/false (history hai ya nahi) }]
let activeIdx = -1;

const norm = (s) => String(s ?? "").toLowerCase().trim();
const haystack = (b) => norm([b.title, b.category, ...(b.keywords || [])].join(" "));

const pool = [...new Set(
  BOOKS.flatMap((b) => [b.title, ...(b.keywords || [])])
    .filter(Boolean).map((s) => String(s).trim())
)];

/* ---------- Search history (phone me save hoti hai) ---------- */
const HKEY = "nw_search_history";
const loadHist = () => { try { return JSON.parse(localStorage.getItem(HKEY)) || []; } catch { return []; } };
const saveHist = (arr) => { try { localStorage.setItem(HKEY, JSON.stringify(arr.slice(0, 8))); } catch {} };

function addHist(q) {
  q = String(q).trim();
  if (q.length < 2 || !filterBooks(q).length) return;      // bekar search save nahi hoga
  const rest = loadHist().filter((s) => norm(s) !== norm(q));
  saveHist([q, ...rest]);
}
function removeHist(q) { saveHist(loadHist().filter((s) => s !== q)); }

/* ---------- Cards dikhana ---------- */
function filterBooks(q) {
  const words = norm(q).split(/\s+/).filter(Boolean);
  return words.length
    ? BOOKS.filter((b) => { const h = haystack(b); return words.every((w) => h.includes(w)); })
    : BOOKS;
}

function renderBooks(list = BOOKS, query = "") {
  grid.innerHTML = "";
  grid.classList.toggle("filtered", !firstRender);
  firstRender = false;

  const n = list.length;
  countEl.textContent = `${n} ${n === 1 ? "eBook" : "eBooks"}`;

  if (!n) {
    grid.innerHTML = query
      ? `<p class="empty">“${esc(query)}” ke liye koi eBook nahi mili.<br>Kuch aur likh kar dekho.</p>`
      : '<p class="empty">Abhi koi book nahi hai.</p>';
    return;
  }
  list.forEach((book, i) => grid.appendChild(createCard(book, i)));
}

function runSearch(q) { renderBooks(filterBooks(q), q.trim()); }

/* ---------- Suggestions ---------- */
const ICON_SEARCH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';
const ICON_CLOCK  = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';

function hideSuggest() {
  suggestBox.hidden = true;
  suggestBox.innerHTML = "";
  hits = [];
  activeIdx = -1;
}

function showSuggest(q) {
  const n = norm(q);
  const hist = loadHist();
  let list;

  if (!n) {
    list = hist.slice(0, 6).map((t) => ({ t, h: true }));         // khali box = history
  } else {
    const fromHist = hist
      .filter((s) => norm(s).includes(n) && norm(s) !== n)
      .map((t) => ({ t, h: true }));
    const seen = new Set(fromHist.map((x) => norm(x.t)));
    const fromPool = pool
      .filter((s) => norm(s).includes(n) && norm(s) !== n && !seen.has(norm(s)))
      .sort((a, b) => (norm(b).startsWith(n) - norm(a).startsWith(n)) || a.length - b.length)
      .map((t) => ({ t, h: false }));
    list = [...fromHist, ...fromPool].slice(0, 7);                // history pehle, phir keywords
  }

  hits = list;
  if (!list.length) return hideSuggest();

  const head = !n
    ? '<li class="head"><span>Recent searches</span><button class="clr" type="button">Sab hatao</button></li>'
    : "";

  suggestBox.innerHTML = head + list.map((x, i) => {
    const at = n ? x.t.toLowerCase().indexOf(n) : -1;
    const text = at < 0 ? esc(x.t)
      : `${esc(x.t.slice(0, at))}<b>${esc(x.t.slice(at, at + n.length))}</b>${esc(x.t.slice(at + n.length))}`;
    return `<li role="option" data-i="${i}">${x.h ? ICON_CLOCK : ICON_SEARCH}<span>${text}</span>` +
           (x.h ? `<button class="rm" type="button" data-rm="${i}" aria-label="Hatao">✕</button>` : "") + `</li>`;
  }).join("");

  suggestBox.hidden = false;
  activeIdx = -1;
}

function setActive(i) {
  suggestBox.querySelectorAll("li[data-i]").forEach((li, k) => li.classList.toggle("active", k === i));
  activeIdx = i;
}

/* ---------- Back button ---------- */
let pushed = false;   // search panel khula hai ya nahi

function openPanel() {
  if (!pushed) {
    pushed = true;
    history.pushState({ nw: 1 }, "");
  }
}

function closePanel() {
  if (pushed) history.back();   // popstate neeche cleanup kar dega
}

function clearAll() {
  input.value = "";
  clearBtn.hidden = true;
  hideSuggest();
  runSearch("");
  input.blur();
}

// Phone ka back: search band, saari books wapas, site me hi raho
window.addEventListener("popstate", () => {
  if (pushed) {
    pushed = false;
    clearAll();
  }
});

/* ---------- Search box click par upar jana + upar chipakna ---------- */
function goTop() {
  const y = sentinel.getBoundingClientRect().top + window.scrollY - 4;
  window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
}

new IntersectionObserver(([e]) => {
  searchWrap.classList.toggle("stuck", !e.isIntersecting && e.boundingClientRect.top < 0);
}).observe(sentinel);

/* ---------- Events ---------- */
function pick(text) {
  input.value = text;
  clearBtn.hidden = false;
  runSearch(text);
  addHist(text);
  hideSuggest();
  input.blur();
}

input.addEventListener("focus", () => {
  openPanel();
  goTop();
  showSuggest(input.value);
});

input.addEventListener("input", () => {
  const q = input.value;
  clearBtn.hidden = !q;
  openPanel();
  runSearch(q);
  showSuggest(q);
});

input.addEventListener("keydown", (e) => {
  const n = hits.length;
  if (e.key === "ArrowDown" && n) { e.preventDefault(); setActive((activeIdx + 1) % n); }
  else if (e.key === "ArrowUp" && n) { e.preventDefault(); setActive((activeIdx - 1 + n) % n); }
  else if (e.key === "Enter") {
    e.preventDefault();
    if (activeIdx >= 0 && hits[activeIdx]) { pick(hits[activeIdx].t); return; }
    addHist(input.value);
    hideSuggest();
    input.blur();
    if (!norm(input.value)) closePanel();
  }
  else if (e.key === "Escape") {
    hideSuggest();
    if (!norm(input.value)) closePanel();
  }
});

suggestBox.addEventListener("click", (e) => {
  const rm = e.target.closest(".rm");
  if (rm) { removeHist(hits[Number(rm.dataset.rm)].t); showSuggest(input.value); return; }
  if (e.target.closest(".clr")) { saveHist([]); hideSuggest(); return; }
  const li = e.target.closest("li[data-i]");
  if (li) pick(hits[Number(li.dataset.i)].t);
});

clearBtn.addEventListener("click", () => {
  input.value = "";
  clearBtn.hidden = true;
  runSearch("");
  input.focus();
  showSuggest("");
});

// Search ke baad Buy dabaya to wo search history me judega
grid.addEventListener("click", (e) => {
  if (pushed && norm(input.value) && e.target.closest(".buy")) addHist(input.value);
});

// Bahar tap kiya aur kuch likha nahi tha, to panel band karo
document.addEventListener("click", (e) => {
  if (searchWrap.contains(e.target)) return;
  hideSuggest();
  if (pushed && !norm(input.value)) closePanel();
});

renderBooks();
document.getElementById("year").textContent = new Date().getFullYear();

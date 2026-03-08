const API_KEY = "333b8027a6d4ce8c045461693bfa0771";

const BASE = "https://api.themoviedb.org/3";
const IMG = "https://image.tmdb.org/t/p/w500";

const content = document.getElementById("content");
const modal = document.getElementById("modal");
const videoContainer = document.getElementById("videoContainer");
const closeModal = document.getElementById("closeModal");
const searchInput = document.getElementById("searchInput");
const searchForm = document.getElementById("searchForm");
const statusEl = document.getElementById("status");

// minha lista (persistida em localStorage)
let myList = JSON.parse(localStorage.getItem("myList")) || [];
function saveMyList() {
  localStorage.setItem("myList", JSON.stringify(myList));
}

async function fetchData(url) {
  const res = await fetch(url);
  return await res.json();
}

function render(items, type, options = {}) {
  // options.showList indica que estamos renderizando a nossa lista em vez de dados da API
  content.innerHTML = "";

  items.forEach((item) => {
    if (!item.poster_path) return;
    if (item.media_type === "person") return;

    const title = item.title || item.name;
    const mediaType = item.media_type || type;

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${IMG}${item.poster_path}" alt="${title}">
      <h3>${title}</h3>
    `;

    card.onclick = () => openTrailer(item.id, mediaType, title);

    // botão de adicionar/remover da "Minha Lista"
    const isSaved = myList.some(
      (i) => i.id === item.id && i.type === mediaType
    );
    const addBtn = document.createElement("button");
    addBtn.className = "add-btn";
    addBtn.textContent = isSaved ? "✔" : "+";

    addBtn.onclick = (e) => {
      e.stopPropagation();
      toggleList(item, mediaType, title);
      // atualiza o texto do botão
      addBtn.textContent = myList.some(
        (i) => i.id === item.id && i.type === mediaType
      )
        ? "✔"
        : "+";
    };
    card.appendChild(addBtn);

    content.appendChild(card);
  });
}

async function openTrailer(id, type, title) {
  let data = await fetchData(
    `${BASE}/${type}/${id}/videos?api_key=${API_KEY}&language=pt-BR`
  );

  if (!data.results || data.results.length === 0) {
    data = await fetchData(`${BASE}/${type}/${id}/videos?api_key=${API_KEY}`);
  }
  if (!data.results || data.results.length === 0) {
    data = await fetchData(
      `${BASE}/${type}/${id}/videos?api_key=${API_KEY}&language=en-US`
    );
  }

  // procura trailer do YouTube; aceita qualquer tipo que contenha "trailer"
  let video = data.results.find(
    (v) => v.type === "Trailer" && v.site === "YouTube"
  );
  if (!video) {
    video = data.results.find(
      (v) =>
        v.site === "YouTube" &&
        v.type &&
        v.type.toLowerCase().includes("trailer")
    );
  }
  if (!video) {
    video = data.results.find((v) => v.site === "YouTube");
  }

  modal.style.display = "flex";

  if (video) {
    videoContainer.innerHTML = `
      <iframe
        src="https://www.youtube.com/embed/${video.key}?autoplay=1"
        allowfullscreen>
      </iframe>
    `;
  } else {
    const query = encodeURIComponent(title + " trailer");
    videoContainer.innerHTML = `
      <div class="no-trailer">
        Trailer não disponível<br>
        <a href="https://www.youtube.com/results?search_query=${query}" target="_blank" class="fallback-link">
          Procurar no YouTube
        </a>
      </div>
    `;
  }
}

closeModal.onclick = () => {
  modal.style.display = "none";
  videoContainer.innerHTML = "";
};

async function loadHome() {
  const data = await fetchData(
    `${BASE}/trending/movie/week?api_key=${API_KEY}`
  );
  render(data.results, "movie");
  // statusEl stays hidden or unused now
}

async function loadMovies() {
  const data = await fetchData(
    `${BASE}/movie/popular?api_key=${API_KEY}&language=pt-BR`
  );
  render(data.results, "movie");
}

async function loadSeries() {
  const data = await fetchData(
    `${BASE}/tv/popular?api_key=${API_KEY}&language=pt-BR`
  );
  render(data.results, "tv");
}

// gênero opcional
async function loadGenre(id) {
  const data = await fetchData(
    `${BASE}/discover/movie?api_key=${API_KEY}&language=pt-BR&with_genres=${id}`
  );
  render(data.results, "movie");
}
function toggleList(item, type, title) {
  const exists = myList.find(
    (i) => i.id === item.id && i.type === type
  );
  if (exists) {
    myList = myList.filter(
      (i) => !(i.id === item.id && i.type === type)
    );
  } else {
    myList.push({
      id: item.id,
      type,
      title,
      poster_path: item.poster_path,
    });
  }
  saveMyList();
}

function showMyList() {
  if (myList.length === 0) {
    content.innerHTML = "<p class='no-results'>Minha lista está vazia.</p>";
    statusEl.textContent = "Minha lista vazia";
    return;
  }
  // reconstruir os objetos para o render
  const items = myList.map((i) => ({
    id: i.id,
    title: i.title,
    poster_path: i.poster_path,
    media_type: i.type,
  }));
  render(items, null, { showList: true });
  statusEl.textContent = "Minha lista";
}
async function search() {
  const q = searchInput.value.trim();
  if (!q) return;

  const data = await fetchData(
    `${BASE}/search/multi?api_key=${API_KEY}&language=pt-BR&query=${q}`
  );

  const results = data.results.filter(
    (item) =>
      item.poster_path &&
      (item.media_type === "movie" || item.media_type === "tv")
  );

  content.innerHTML = "";
  results.forEach((item) => {
    const title = item.title || item.name;
    const type = item.media_type;
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${IMG}${item.poster_path}" alt="${title}">
      <h3>${title}</h3>
    `;
    card.onclick = () => openTrailer(item.id, type, title);
    content.appendChild(card);
  });

  statusEl.textContent = `${results.length} resultados para "${q}"`;
}

//
// listeners
//
const navLinks = document.querySelectorAll("nav a.nav-link");
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    // prioriza atributo data antes do texto
    if (link.dataset.action === "movies") {
      loadMovies();
      return;
    }
    if (link.dataset.action === "series") {
      loadSeries();
      return;
    }
    if (link.dataset.genre) {
      loadGenre(link.dataset.genre);
      return;
    }
    const text = link.textContent.trim();
    switch (text) {
      case "Início":
        loadHome();
        break;
      case "Minha Lista":
        showMyList();
        break;
    }
  });
});

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  search();
});

loadHome();
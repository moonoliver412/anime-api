const form = document.getElementById("searchForm");
const input = document.getElementById("searchInput");
const resultsDiv = document.getElementById("results");
const errorDiv = document.getElementById("error");
const favoritesList = document.getElementById("favoritesList");

let favorites = JSON.parse(localStorage.getItem("animeFavorites")) || [];

renderFavorites();

// SEARCH EVENT
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const query = input.value.trim();
  if (!query) return;

  searchAnime(query);
});

// FETCH ANIME
async function searchAnime(query) {
  try {
    errorDiv.textContent = "";
    resultsDiv.innerHTML = "Loading...";

    const res = await fetch(`https://api.jikan.moe/v4/anime?q=${query}&limit=5`);

    if (!res.ok) throw new Error("Failed");

    const data = await res.json();
    displayResults(data.data);

  } catch (err) {
    errorDiv.textContent = "❌ Failed to fetch anime.";
    resultsDiv.innerHTML = "";
  }
}

// DISPLAY RESULTS
function displayResults(animeList) {
  if (!animeList.length) {
    resultsDiv.innerHTML = "No results found.";
    return;
  }

  resultsDiv.innerHTML = "";

  animeList.forEach(anime => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${anime.images.jpg.image_url}" alt="${anime.title}">
      
      <div class="info">
        <h3>${anime.title}</h3>
        <p><strong>Episodes:</strong> ${anime.episodes || "N/A"}</p>
        <p><strong>Rating:</strong> ${anime.score || "N/A"}</p>
        <p class="synopsis">${anime.synopsis?.substring(0, 150) || "No description"}...</p>

        <button class="save-btn" onclick="saveAnime('${anime.title}')">
          ⭐ Save
        </button>
      </div>
    `;

    resultsDiv.appendChild(card);
  });
}

// SAVE FAVORITE
function saveAnime(title) {
  if (!favorites.includes(title)) {
    favorites.push(title);
    localStorage.setItem("animeFavorites", JSON.stringify(favorites));
    renderFavorites();
  }
}

// RENDER FAVORITES
function renderFavorites() {
  favoritesList.innerHTML = "";

  favorites.forEach(title => {
    const li = document.createElement("li");
    li.textContent = title;

    li.onclick = () => {
      input.value = title;
      searchAnime(title);
    };

    favoritesList.appendChild(li);
  });
}
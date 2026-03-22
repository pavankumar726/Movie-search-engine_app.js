// Initialize variables
let allMovies = [...mockMovies];
let filteredMovies = [...mockMovies];

const moviesGrid = document.getElementById("moviesGrid");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const sortBy = document.getElementById("sortBy");
const resetBtn = document.getElementById("resetBtn");
const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");

// Display movies on page load
document.addEventListener("DOMContentLoaded", () => {
  displayMovies(filteredMovies);
});

// Search functionality
searchBtn.addEventListener("click", performSearch);
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    performSearch();
  }
});

function performSearch() {
  const searchTerm = searchInput.value.toLowerCase().trim();

  if (searchTerm === "") {
    filteredMovies = [...allMovies];
  } else {
    filteredMovies = allMovies.filter((movie) => {
      const titleMatch = movie.title.toLowerCase().includes(searchTerm);
      const yearMatch = movie.year.includes(searchTerm);
      const overviewMatch = movie.overview.toLowerCase().includes(searchTerm);
      const ratingMatch = movie.rating.includes(searchTerm);

      return titleMatch || yearMatch || overviewMatch || ratingMatch;
    });
  }

  // Apply current sorting
  applySort();
  displayMovies(filteredMovies);
}

// Sorting functionality
sortBy.addEventListener("change", applySort);

function applySort() {
  const sortOption = sortBy.value;

  const moviesCopy = [...filteredMovies];

  switch (sortOption) {
    case "rating-desc":
      moviesCopy.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
      break;
    case "rating-asc":
      moviesCopy.sort((a, b) => parseFloat(a.rating) - parseFloat(b.rating));
      break;
    case "year-desc":
      moviesCopy.sort((a, b) => parseInt(b.year) - parseInt(a.year));
      break;
    case "year-asc":
      moviesCopy.sort((a, b) => parseInt(a.year) - parseInt(b.year));
      break;
    case "title":
      moviesCopy.sort((a, b) => a.title.localeCompare(b.title));
      break;
  }

  filteredMovies = moviesCopy;
  displayMovies(filteredMovies);
}

// Reset functionality
resetBtn.addEventListener("click", () => {
  searchInput.value = "";
  sortBy.value = "rating-desc";
  filteredMovies = [...allMovies];
  applySort();
  displayMovies(filteredMovies);
});

// Display movies function
function displayMovies(movies) {
  moviesGrid.innerHTML = "";

  if (movies.length === 0) {
    noResults.style.display = "block";
    resultCount.textContent = "Showing 0 movies";
  } else {
    noResults.style.display = "none";
    resultCount.textContent = `Showing ${movies.length} movie${movies.length !== 1 ? "s" : ""}`;

    movies.forEach((movie) => {
      const movieCard = createMovieCard(movie);
      moviesGrid.appendChild(movieCard);
    });
  }
}

// Create individual movie card
function createMovieCard(movie) {
  const card = document.createElement("div");
  card.className = "movie-card";
  card.innerHTML = `
        <img src="${movie.poster}" alt="${movie.title}" class="movie-poster" onerror="this.src='https://via.placeholder.com/200x300?text=No+Image'">
        <div class="movie-info">
            <h3 class="movie-title">${movie.title}</h3>
            <div class="movie-meta">
                <span class="movie-year">${movie.year}</span>
                <span class="movie-rating">⭐ ${movie.rating}</span>
            </div>
            <p class="movie-overview">${movie.overview}</p>
        </div>
    `;

  // Add click event to show full details (optional)
  card.addEventListener("click", () => {
    showMovieDetails(movie);
  });

  return card;
}

// Optional: Show detailed view
function showMovieDetails(movie) {
  const modal = document.createElement("div");
  modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    `;

  const content = document.createElement("div");
  content.style.cssText = `
        background: white;
        border-radius: 10px;
        padding: 30px;
        max-width: 600px;
        max-height: 80vh;
        overflow-y: auto;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
    `;

  content.innerHTML = `
        <button style="float: right; background: none; border: none; font-size: 1.5rem; cursor: pointer;">×</button>
        <img src="${movie.poster}" alt="${movie.title}" style="width: 100%; max-height: 300px; object-fit: cover; border-radius: 8px; margin-bottom: 20px;">
        <h2 style="margin: 0 0 10px 0; color: #333;">${movie.title}</h2>
        <div style="display: flex; gap: 20px; margin-bottom: 20px;">
            <span style="font-size: 1rem; color: #666;">
                <strong>Year:</strong> ${movie.year}
            </span>
            <span style="font-size: 1rem; color: #666;">
                <strong>Rating:</strong> <span style="background: #667eea; color: white; padding: 2px 8px; border-radius: 4px;">⭐ ${movie.rating}</span>
            </span>
        </div>
        <p style="color: #666; line-height: 1.6; margin: 0;">${movie.overview}</p>
    `;

  const closeBtn = content.querySelector("button");
  closeBtn.addEventListener("click", () => {
    modal.remove();
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.remove();
    }
  });

  modal.appendChild(content);
  document.body.appendChild(modal);
}

const API_KEY = `48148616`;

const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const moviesGrid = document.querySelector("#moviesGrid");
const resultsInfo = document.querySelector("#resultsInfo");
const sortSelect = document.querySelector("#sortSelect");

let originalMovies = [];
let currentMovies = [];


//Event Listener (for the search bar)

searchForm.addEventListener("submit", (event) => {
  //.preventDefault will stop the page from refreshing
  event.preventDefault();
  
  //variable searchTerm is pulling info from the text input field
  const searchTerm = searchInput.value.trim();
  if (searchTerm) {
    // runs function below when an term is input on the main webpage for it to search
    fetchMovies(searchTerm);
  }
});


// Shows skeleton loading cards
function showSkeletons() {
  // 6 times of the movie cards
  const skeletons = Array(6).fill(0).map( () =>
    `<div class="movie-card movie-card--skeleton">
  <div class="movie-card__img movie-card__img--skeleton" ></div>
  <div class="movie-card__title movie-card__title--skeleton" ></div>
  <div class="movie-card__year movie-card__year--skeleton" ></div>
  </div>
  `,)
  .join("");
  // the .join('') because its an array going to a string
  
  // function ends with the .innerHTML sending info to the movie grid HTML
  moviesGrid.innerHTML = skeletons;
}

// Fetch movies from API
async function fetchMovies(searchTerm) {
  showSkeletons();
  
  const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}`);
  
  const data = await response.json();
  
  if (data.Response === "True") {
    originalMovies = data.Search;
    currentMovies = [...originalMovies];
    resultsInfo.textContent = `Now Showing: ${searchTerm}`;
    sortSelect.value = `default`;
    // display only 6 instead of the default of 10 
    displayMovies(currentMovies.slice(0, 6));
  } else {
    resultsInfo.textContent = `Movie: ${searchTerm}`;
    moviesGrid.innerHTML = `<p>Movie not found.</p>`;
    currentMovies = [];
  }
}

fetchMovies("Star Wars")

//Display movies
function displayMovies(movies) {
  const html = movies.map(function (movie) {
    const poster = movie.Poster !== `N/A` ? movie.Poster : ``;
    
    return ` 
    <div class="movie-card">
    ${poster ? `<img class="movie-card__img" src="${poster}" alt="${movie.Title}">` : `<div class="movie-card_poster-placeholder">Movie Poster<br>NotAvailable</div>`}
    <h2 class="movie-card__title">${movie.Title}</h2>
    <p class="movie-card__year">${movie.Year}</p>
    </div>
    `;
  })
  .join(``);
  
  moviesGrid.innerHTML = html;
  
  //add error listeners after DOM insertion
  moviesGrid.querySelectorAll(`.movie-card__img`).forEach(img => {
    img.addEventListener(`error`, () => {
      const placeholder = document.createElement(`div`);
      placeholder.className = `movie-card__poster-placeholder`;
      placeholder.innerHTML = `Movie Poster<br>NotAvailable`;
      img.replaceWith(placeholder);
    });
  });
}

//  sort movies
sortSelect.addEventListener('change', (event) => {
  sortMovies (event.target.value);
});

function sortMovies(sortType) {
let sortedMovies;

if (sortType === 'a-z') {
  sortedMovies = [...currentMovies].sort((a, b) => a.Title.localeCompare(b.Title));
}
else if (sortType === 'z-a') {
  sortedMovies = [...currentMovies].sort((a, b) => b.Title.localeCompare(a.Title));
}
else if (sortType === 'newest') {
    sortedMovies = [...currentMovies].sort((a, b) => Number(b.Year) - Number(a.Year)); 
}
else if (sortType === 'oldest') {
  sortedMovies = [...currentMovies].sort((a, b) => Number(a.Year) - Number(b.Year));
}
else {
  sortedMovies = [...originalMovies];
}

currentMovies = sortedMovies;
displayMovies (currentMovies.slice(0, 6));

}

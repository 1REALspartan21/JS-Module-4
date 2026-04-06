const API_KEY = `48148616`;

const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const moviesGrid = document.querySelector("#moviesGrid");
const resultsInfo = document.querySelector("#resultsInfo");
const sortSelect = document.querySelector("#sortSelect");

let currentMovies = [];

//Event Listener (for the search bar)
searchForm.addEventListener("submit", (e) => {
  //.preventDefault will stop the page from refreshing
  e.preventDefault();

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
  const skeletons = Array(6)
    .fill(0)
    .map(
      () =>
        `<div class="movie-card movie-card--skeleton">
  <div class="movie-card__img movie-card__img--skeleton" ></div>
  <div class="movie-card__title movie-card__title--skeleton" ></div>
  <div class="movie-card__year movie-card__year--skeleton" ></div>
  </div>
  `,
    )
    .join("");
  // the .join('') because its an array going to a string

  // function ends with the .innerHTML sending info to the movie grid HTML
  moviesGrid.innerHTML = skeletons;
}

// Fetch movies from API
async function fetchMovies(searchTerm) {
  showSkeletons();

  const response = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}`,
  );
  const data = await response.json();

  if (data.Response === "True") {
    resultsInfo.textContent = `Showing: ${searchTerm}`;
    sortSelect.value = `default`;
    currentMovies = data.Search.slice(0, 6);
    displayMovies(currentMovies);
  } else {
    resultsInfo.textContent = `Showing: ${searchTerm}`;
    moviesGrid.innerHTML = `<p>No movies found.</p>`;
    currentMovies = [];
  }
}

//Display movies
function displayMovies(movies) {
  const html = movies
    .map(function (movie) {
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
  moviesGrid.querySelectorAll(`.movie-card__img`).forEach((img) => {
    img.addEventListener(`error`, () => {
      const placeholder = document.createElement(`div`);
      placeholder.className = `movie-card__poster-placeholder`;
      placeholder.innerHTML = `Movie Poster<br>NotAvailable`;
      img.replaceWith(placeholder);
    });
  });
}

async function main() {
  const users = await fetch(
    `http://www.omdbapi.com/?i=tt3896198&apikey=48148616`,
  );
  const usersData = await users.json();
  console.log(usersData);

  const userListEl = document.querySelector(".user-list");

  console.log(userListEl);
  userListEl.innerHTML = usersData.results
    .map((platform) => {
      return `
      <div class="user-card__container">
                      <h3>id</h4>
                        <p><b>${Title}</b> </p>
                        <p><b>${Genre}</b> </p>
                        <p><b>${Actors}</b> </p>
                        <p><b>${Year}</b> </p>
                        <p><b>${Poster}</b> </p>
                        <p><b>${Rated}</b> </p>
                        
                      </div>
    `;
    })
    .join("");
}
main();

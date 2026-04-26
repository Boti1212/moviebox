const API_URL = "https://nodejs111.dszcbaross.edu.hu/api/movie";

const gallery = document.getElementById("gallery");
const movieList = document.getElementById("movie-list");

// filmek lekérése
async function loadMovies() {
    try {
        const res = await fetch(API_URL);
        const data = await res.json();

        displayMovies(data);
        displaySidebar(data);

    } catch (err) {
        gallery.innerHTML = "<p>Hiba történt!</p>";
        console.error(err);
    }
}

// sidebar lista
function displaySidebar(movies) {
    movieList.innerHTML = "";

    movies.forEach(movie => {
        const li = document.createElement("li");

        li.innerHTML = `<a href="#">${movie.title}</a>`;
        movieList.appendChild(li);
    });
}

// galéria
function displayMovies(movies) {
    gallery.innerHTML = "";

    movies.forEach((movie, index) => {
        const div = document.createElement("div");
        div.classList.add("card");

        // egyszerű bento variálás
        if (index === 0) div.classList.add("large");
        else if (index % 5 === 0) div.classList.add("wide");
        else if (index % 7 === 0) div.classList.add("tall");

        div.innerHTML = `
            <img src="${movie.image}" alt="${movie.title}">
            <div class="card-title">${movie.title}</div>
        `;

        gallery.appendChild(div);
    });
}

// indítás
loadMovies();
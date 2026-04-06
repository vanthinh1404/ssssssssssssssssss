const movies = [
    { title: "Avengers: Endgame", year: 2019, genres: ["Hành động", "Khoa học viễn tưởng"], desc: "Sau sự kiện Thanos tiêu diệt một nửa vũ trụ...", rating: 8.4, duration: "181 phút", director: "Anthony & Joe Russo", cast: "Robert Downey Jr., Chris Evans, Scarlett Johansson", poster: "endgame.jpg" },
    { title: "Spider-Man: No Way Home", year: 2021, genres: ["Hành động", "Giả tưởng"], desc: "Người nhện đối mặt đa vũ trụ", rating: 8.5, duration: "148 phút", director: "Jon Watts", cast: "Tom Holland, Zendaya, Benedict Cumberbatch", poster: "nowayhome.jpg" },
    { title: "The Batman", year: 2022, genres: ["Hành động", "Tội phạm"], desc: "Người dơi chiến đấu chống tội phạm", rating: 9.1, duration: "176 phút", director: "Matt Reeves", cast: "Robert Pattinson, Zoë Kravitz", poster: "batman.jpg" },
    { title: "Titanic", year: 1997, genres: ["Lãng mạn", "Drama"], desc: "Chuyện tình trên con tàu định mệnh", rating: 8.7, duration: "195 phút", director: "James Cameron", cast: "Leonardo DiCaprio, Kate Winslet", poster: "titanic.jpg" },
    { title: "Inception", year: 2010, genres: ["Khoa học viễn tưởng", "Thriller"], desc: "Giấc mơ trong giấc mơ", rating: 9.2, duration: "148 phút", director: "Christopher Nolan", cast: "Leonardo DiCaprio, Joseph Gordon-Levitt", poster: "inception.jpg" },
    { title: "Interstellar", year: 2014, genres: ["Khoa học viễn tưởng", "Drama"], desc: "Du hành không gian cứu nhân loại", rating: 8.1, duration: "169 phút", director: "Christopher Nolan", cast: "Matthew McConaughey, Anne Hathaway", poster: "inter.jpg" },
    { title: "Fast & Furious 9", year: 2021, genres: ["Hành động"], desc: "Đua xe tốc độ cao", rating: 8.9, duration: "143 phút", director: "Justin Lin", cast: "Vin Diesel, John Cena", poster: "fast.jpg" },
    { title: "Joker", year: 2019, genres: ["Drama", "Tội phạm"], desc: "Sự ra đời của Joker", rating: 8.9, duration: "122 phút", director: "Todd Phillips", cast: "Joaquin Phoenix", poster: "joker.jpg" },
    { title: "Frozen II", year: 2019, genres: ["Hoạt hình", "Giả tưởng"], desc: "Hành trình của Elsa", rating: 8.3, duration: "103 phút", director: "Chris Buck, Jennifer Lee", cast: "Idina Menzel, Kristen Bell", poster: "frozen.jpg" },
    { title: "Doctor Strange", year: 2016, genres: ["Hành động", "Giả tưởng"], desc: "Pháp sư tối thượng", rating: 8.5, duration: "115 phút", director: "Scott Derrickson", cast: "Benedict Cumberbatch", poster: "doctor.jpg" },
    { title: "Black Panther", year: 2018, genres: ["Hành động", "Phiêu lưu"], desc: "Vị vua Wakanda", rating: 8.4, duration: "134 phút", director: "Ryan Coogler", cast: "Chadwick Boseman", poster: "black.jpg" },
    { title: "Harry Potter", year: 2001, genres: ["Giả tưởng", "Phiêu lưu"], desc: "Cậu bé phù thủy", rating: 8.4, duration: "152 phút", director: "Chris Columbus", cast: "Daniel Radcliffe, Emma Watson", poster: "harry.jpg" }
];

const movieList = document.getElementById("movieList");
const genreFilters = document.getElementById("genreFilters");
const searchInput = document.getElementById("searchInput");
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");

/* Render phim */
function renderMovies(list) {
    movieList.innerHTML = "";
    list.forEach(m => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `
            <img src="${m.poster}" alt="${m.title}">
            <h3>${m.title}</h3>
            <p>${m.year}</p>
            <small>${m.genres.join(", ")}</small>
        `;
        div.onclick = () => openModal(m);
        movieList.appendChild(div);
    });
}

/* Thể loại */
function getGenres() {
    const set = new Set();
    movies.forEach(m => m.genres.forEach(g => set.add(g)));
    return [...set];
}

function renderGenres() {
    genreFilters.innerHTML = "";
    getGenres().forEach(g => {
        const label = document.createElement("label");
        label.innerHTML = `<input type="checkbox" value="${g}"> ${g}`;
        genreFilters.appendChild(label);
    });
}

/* Filter */
function filterMovies() {
    const keyword = searchInput.value.toLowerCase();
    const checked = [...genreFilters.querySelectorAll("input:checked")].map(i => i.value);
    const result = movies.filter(m => {
        const matchName = m.title.toLowerCase().includes(keyword);
        const matchGenre = checked.length === 0 || checked.some(g => m.genres.includes(g));
        return matchName && matchGenre;
    });
    renderMovies(result);
}

/* Debounce (Đã sửa lỗi ngoặc) */
function debounce(fn, delay) {
    let timeout;
    return function () {
        clearTimeout(timeout);
        timeout = setTimeout(fn, delay);
    };
}

/* XỬ LÝ MODAL (Đã đưa ra ngoài hàm debounce) */
function hideModal() {
    modal.classList.add("hidden");
}

if (closeModal) {
    closeModal.onclick = hideModal;
}

window.onclick = function(event) {
    if (event.target == modal) {
        hideModal();
    }
}

document.addEventListener('keydown', (e) => {
    if (e.key === "Escape") {
        hideModal();
    }
});

function openModal(movie) {
    modal.classList.remove("hidden");
    document.getElementById("modalImg").src = movie.poster;
    document.getElementById("modalTitle").textContent = movie.title;
    document.getElementById("modalYear").textContent = "📅 " + movie.year;
    document.getElementById("modalRating").textContent = "⭐ " + movie.rating + "/10";
    document.getElementById("modalDuration").textContent = "⏱ " + movie.duration;
    document.getElementById("modalDesc").textContent = movie.desc;
    document.getElementById("modalDirector").textContent = movie.director;
    document.getElementById("modalCast").textContent = movie.cast;

    const genresDiv = document.getElementById("modalGenres");
    genresDiv.innerHTML = "";
    movie.genres.forEach(g => {
        const span = document.createElement("span");
        span.textContent = g;
        genresDiv.appendChild(span);
    });
}

/* Khởi chạy sự kiện */
const debounceSearch = debounce(filterMovies, 300);
searchInput.addEventListener("input", debounceSearch);
genreFilters.addEventListener("change", filterMovies);

/* Dark Mode */
const toggle = document.getElementById("themeToggle");
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    if (toggle) toggle.checked = true;
}

if (toggle) {
    toggle.addEventListener("change", () => {
        document.body.classList.toggle("dark");
        localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
    });
}

renderMovies(movies);
renderGenres();
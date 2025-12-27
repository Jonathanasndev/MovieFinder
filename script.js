const API_KEY = '70ca443603eaf2b10bac25d5f8d0958d'; // <--- COLE SUA CHAVE AQUI
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_URL = 'https://image.tmdb.org/t/p/w500';
const SEARCH_URL = `${BASE_URL}/search/movie?api_key=${API_KEY}&language=pt-BR&query=`;

const grid = document.getElementById('movies-grid');
const form = document.getElementById('search-button');
const input = document.getElementById('search-input');
const sectionTitle = document.getElementById('section-title');

// 1. Buscar Filmes Populares ao carregar
document.addEventListener('DOMContentLoaded', () => {
    getMovies(`${BASE_URL}/discover/movie?sort_by=popularity.desc&api_key=${API_KEY}&language=pt-BR`);
});

async function getMovies(url) {
    try {
        const res = await fetch(url);
        const data = await res.json();
        renderMovies(data.results);
    } catch (error) {
        console.error("Erro ao buscar filmes:", error);
    }
}

// 2. Renderizar cards na tela
function renderMovies(movies) {
    grid.innerHTML = '';

    movies.forEach(movie => {
        const { title, poster_path, vote_average, id, release_date } = movie;
        const movieCard = document.createElement('div');
        movieCard.classList.add('movie-card');
        
        // Verifica se existe poster, senão usa uma imagem padrão
        const poster = poster_path ? IMG_URL + poster_path : 'https://via.placeholder.com/500x750?text=Sem+Poster';

        movieCard.innerHTML = `
            <img src="${poster}" alt="${title}">
            <div class="movie-info">
                <h3>${title}</h3>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span class="rating"><i class="fas fa-star"></i> ${vote_average.toFixed(1)}</span>
                    <span style="font-size: 0.7rem; opacity: 0.6;">${release_date ? release_date.split('-')[0] : ''}</span>
                </div>
            </div>
        `;

        movieCard.addEventListener('click', () => openMovieDetails(id));
        grid.appendChild(movieCard);
    });
}

// 3. Lógica de Busca
function handleSearch() {
    const searchTerm = input.value;
    if (searchTerm && searchTerm !== '') {
        sectionTitle.innerText = `Resultados para: ${searchTerm}`;
        getMovies(SEARCH_URL + searchTerm);
    } else {
        window.location.reload();
    }
}

form.addEventListener('click', handleSearch);
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});

// 4. Detalhes do Filme (Modal)
async function openMovieDetails(id) {
    const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=pt-BR`);
    const movie = await res.json();

    const modal = document.getElementById('movie-modal');
    const details = document.getElementById('modal-details');

    details.innerHTML = `
        <div class="modal-body" style="display: flex; gap: 20px; flex-wrap: wrap;">
            <img src="${IMG_URL + movie.poster_path}" style="max-width: 300px; border-radius: 10px;">
            <div style="flex: 1; min-width: 300px;">
                <h2 style="color: var(--primary); margin-bottom: 10px;">${movie.title}</h2>
                <p style="font-style: italic; margin-bottom: 20px; opacity: 0.8;">${movie.tagline || ''}</p>
                <p style="line-height: 1.6; margin-bottom: 20px;">${movie.overview}</p>
                <div style="display: flex; gap: 20px;">
                    <p><strong>Duração:</strong> ${movie.runtime} min</p>
                    <p><strong>Nota:</strong> ⭐ ${movie.vote_average.toFixed(1)}</p>
                </div>
            </div>
        </div>
    `;
    modal.style.display = 'flex';
}

// Fechar Modal
document.querySelector('.close-modal').onclick = () => {
    document.getElementById('movie-modal').style.display = 'none';
};
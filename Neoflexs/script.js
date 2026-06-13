// ============================================================
// PERFECT RESPONSIVE MOVIE CARDS - Complete Script
// ============================================================

const contentData = [
    { id: 'm1', title: 'The Last Frontier', type: 'movie', rating: 8.5, year: 2024, quality: 'HD', genre: ['Sci-Fi', 'Adventure'], poster: 'https://picsum.photos/seed/m1/400/600', description: 'A team of elite astronauts embarks on humanity\'s most ambitious mission to colonize a distant exoplanet.', trailer: '6mJhTAnwbXc', cast: 'Chris Hemsworth, Zendaya, Oscar Isaac' },
    { id: 'm2', title: 'Shadow Protocol', type: 'movie', rating: 8.2, year: 2024, quality: 'HD', genre: ['Action', 'Thriller'], poster: 'https://picsum.photos/seed/m2/400/600', description: 'A disavowed agent must uncover a global conspiracy.', trailer: '6mJhTAnwbXc', cast: 'Scarlett Johansson, Idris Elba' },
    { id: 'm3', title: 'Eternal Garden', type: 'movie', rating: 7.9, year: 2023, quality: 'HD', genre: ['Drama', 'Romance'], poster: 'https://picsum.photos/seed/m3/400/600', description: 'Two souls meet across different lifetimes.', trailer: '6mJhTAnwbXc', cast: 'Emma Stone, Dev Patel' },
    { id: 'm4', title: 'Cyber Warriors', type: 'movie', rating: 8.7, year: 2024, quality: 'HD', genre: ['Sci-Fi', 'Action'], poster: 'https://picsum.photos/seed/m4/400/600', description: 'Cybernetically enhanced soldiers fight a rogue AI.', trailer: '6mJhTAnwbXc', cast: 'Keanu Reeves, Gemma Chan' },
    { id: 'm5', title: 'Midnight Whispers', type: 'movie', rating: 7.5, year: 2023, quality: 'CAM', genre: ['Horror', 'Mystery'], poster: 'https://picsum.photos/seed/m5/400/600', description: 'A journalist uncovers chilling secrets in a village.', trailer: '6mJhTAnwbXc', cast: 'Anya Taylor-Joy, Willem Dafoe' },
    { id: 'm6', title: 'Ocean\'s Legacy', type: 'movie', rating: 8.1, year: 2024, quality: 'HD', genre: ['Adventure', 'Fantasy'], poster: 'https://picsum.photos/seed/m6/400/600', description: 'An archaeologist discovers an ancient underwater kingdom.', trailer: '6mJhTAnwbXc', cast: 'Jason Momoa, Zoe Saldana' },
    { id: 'm7', title: 'The Iron Crown', type: 'movie', rating: 8.3, year: 2023, quality: 'HD', genre: ['Fantasy', 'Action'], poster: 'https://picsum.photos/seed/m7/400/600', description: 'A blacksmith unites fractured kingdoms.', trailer: '6mJhTAnwbXc', cast: 'Henry Cavill, Ana de Armas' },
    { id: 'm8', title: 'Neon Nights', type: 'movie', rating: 7.8, year: 2024, quality: 'HD', genre: ['Drama', 'Sci-Fi'], poster: 'https://picsum.photos/seed/m8/400/600', description: 'A jazz musician discovers her music can alter reality.', trailer: '6mJhTAnwbXc', cast: 'Ryan Gosling, Janelle Monae' },
    { id: 'm9', title: 'Crimson Dawn', type: 'movie', rating: 7.6, year: 2023, quality: 'HD', genre: ['Horror', 'Thriller'], poster: 'https://picsum.photos/seed/m9/400/600', description: 'Friends encounter an ancient ritual on an island.', trailer: '6mJhTAnwbXc', cast: 'Jenna Ortega, Jacob Elordi' },
    { id: 'm10', title: 'Starfall Odyssey', type: 'movie', rating: 8.9, year: 2024, quality: 'HD', genre: ['Sci-Fi', 'Adventure'], poster: 'https://picsum.photos/seed/m10/400/600', description: 'An interstellar journey across uncharted galaxies.', trailer: '6mJhTAnwbXc', cast: 'Timothée Chalamet, Brie Larson' },
    { id: 'm11', title: 'The Gentle Path', type: 'movie', rating: 7.4, year: 2023, quality: 'HD', genre: ['Romance', 'Drama'], poster: 'https://picsum.photos/seed/m11/400/600', description: 'Two strangers on Camino trail find love.', trailer: '6mJhTAnwbXc', cast: 'Andrew Garfield, Daisy Edgar-Jones' },
    { id: 'm12', title: 'Firestorm', type: 'movie', rating: 8.0, year: 2024, quality: 'HD', genre: ['Action', 'Adventure'], poster: 'https://picsum.photos/seed/m12/400/600', description: 'Firefighters battle the largest wildfire.', trailer: '6mJhTAnwbXc', cast: 'Dwayne Johnson, Margot Robbie' },
    { id: 'a1', title: 'Spirit Chronicles', type: 'anime', rating: 9.1, year: 2024, quality: 'HD', genre: ['Fantasy', 'Adventure'], poster: 'https://picsum.photos/seed/a1/400/600', description: 'A shrine maiden communicates with ancient spirits.', trailer: '6mJhTAnwbXc', cast: 'Yuki Kaji, Maaya Sakamoto' },
    { id: 'a2', title: 'Neon Genesis: Rebirth', type: 'anime', rating: 8.9, year: 2023, quality: 'HD', genre: ['Sci-Fi', 'Drama'], poster: 'https://picsum.photos/seed/a2/400/600', description: 'A reimagining of the classic mecha saga.', trailer: '6mJhTAnwbXc', cast: 'Megumi Ogata, Megumi Hayashibara' },
    { id: 'a3', title: 'Blade of Destiny', type: 'anime', rating: 9.0, year: 2024, quality: 'HD', genre: ['Action', 'Fantasy'], poster: 'https://picsum.photos/seed/a3/400/600', description: 'A cursed swordsman seeks the legendary blade.', trailer: '6mJhTAnwbXc', cast: 'Kenjiro Tsuda, Natsuki Hanae' },
    { id: 'a4', title: 'Cherry Blossom Dreams', type: 'anime', rating: 8.3, year: 2023, quality: 'HD', genre: ['Romance', 'Drama'], poster: 'https://picsum.photos/seed/a4/400/600', description: 'Two students navigate love under cherry blossoms.', trailer: '6mJhTAnwbXc', cast: 'Miyu Irino, Aoi Yuki' },
    { id: 'a5', title: 'Dark Covenant', type: 'anime', rating: 8.7, year: 2024, quality: 'HD', genre: ['Horror', 'Fantasy'], poster: 'https://picsum.photos/seed/a5/400/600', description: 'Demon hunters prevent an ancient evil.', trailer: '6mJhTAnwbXc', cast: 'Junichi Suwabe, Yoko Hikasa' },
    { id: 'a6', title: 'Sky Pirates', type: 'anime', rating: 8.5, year: 2023, quality: 'HD', genre: ['Adventure', 'Comedy'], poster: 'https://picsum.photos/seed/a6/400/600', description: 'Airship pirates hunt treasure in floating islands.', trailer: '6mJhTAnwbXc', cast: 'Rie Kugimiya, Daisuke Ono' },
    { id: 'a7', title: 'Demon King\'s Return', type: 'anime', rating: 9.2, year: 2024, quality: 'HD', genre: ['Action', 'Fantasy'], poster: 'https://picsum.photos/seed/a7/400/600', description: 'The Demon King reincarnates into a human body.', trailer: '6mJhTAnwbXc', cast: 'Yoshitsugu Matsuoka, Ai Kayano' },
    { id: 'a8', title: 'Starlight Academy', type: 'anime', rating: 8.1, year: 2023, quality: 'HD', genre: ['Romance', 'Comedy'], poster: 'https://picsum.photos/seed/a8/400/600', description: 'Rivals find love at an elite arts school.', trailer: '6mJhTAnwbXc', cast: 'Sora Amamiya, Natsuki Hanae' },
];

let currentFilter = 'all';
let searchQuery = '';

// Create Movie Card
function createCard(item) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.innerHTML = `
        <div class="card-poster">
            <img src="${item.poster}" alt="${item.title}" loading="lazy" onerror="this.src='https://picsum.photos/seed/fallback/400/600'">
            <div class="card-badges">
                <span class="card-quality ${item.quality?.toLowerCase() || 'hd'}">${item.quality || 'HD'}</span>
                <span class="card-rating">⭐ ${item.rating}</span>
            </div>
            <div class="card-overlay">
                <button class="card-play-btn">▶</button>
            </div>
        </div>
        <div class="card-info">
            <h3 class="card-title">${item.title}</h3>
            <div class="card-meta">
                <span>📅 ${item.year}</span>
                <span>${item.type === 'movie' ? '🎬' : '🌸'} ${item.type}</span>
            </div>
        </div>
    `;
    
    card.addEventListener('click', () => openDetails(item));
    card.querySelector('.card-play-btn')?.addEventListener('click', (e) => {
        e.stopPropagation();
        openTrailer(item.trailer);
    });
    
    return card;
}

// Render Grid
function renderGrid(grid, items) {
    if (!grid) return;
    grid.innerHTML = '';
    items.forEach((item, i) => {
        const card = createCard(item);
        card.style.animationDelay = `${i * 0.03}s`;
        grid.appendChild(card);
    });
}

// Get Filtered Data
function getFiltered() {
    let data = [...contentData];
    if (currentFilter === 'movie') data = data.filter(i => i.type === 'movie');
    else if (currentFilter === 'anime') data = data.filter(i => i.type === 'anime');
    else if (currentFilter !== 'all') data = data.filter(i => i.genre.includes(currentFilter));
    
    if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        data = data.filter(i => i.title.toLowerCase().includes(q) || i.genre.some(g => g.toLowerCase().includes(q)));
    }
    return data;
}

// Render All
function renderAll() {
    const filtered = getFiltered();
    const movies = filtered.filter(i => i.type === 'movie').sort((a, b) => b.year - a.year);
    const anime = filtered.filter(i => i.type === 'anime').sort((a, b) => b.year - a.year);
    const top = [...filtered].sort((a, b) => b.rating - a.rating).slice(0, 10);
    const trending = [...contentData].sort((a, b) => b.rating - a.rating).slice(0, 10);
    
    renderGrid(document.getElementById('moviesGrid'), movies);
    renderGrid(document.getElementById('animeGrid'), anime);
    renderGrid(document.getElementById('topRatedGrid'), top);
    renderGrid(document.getElementById('trendingSlider'), trending);
}

// Debounce
function debounce(fn, d) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), d); }; }
const debouncedRender = debounce(renderAll, 250);

// Search
document.getElementById('inlineSearch')?.addEventListener('input', e => {
    searchQuery = e.target.value;
    document.getElementById('searchInput').value = e.target.value;
    debouncedRender();
});
document.getElementById('searchInput')?.addEventListener('input', e => {
    searchQuery = e.target.value;
    document.getElementById('inlineSearch').value = e.target.value;
    debouncedRender();
});

// Filter Buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        currentFilter = btn.dataset.filter;
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderAll();
    });
});

// Modals
function openDetails(item) {
    const modal = document.getElementById('detailsModal');
    const content = document.getElementById('modalContent');
    content.innerHTML = `
        <img src="${item.poster}" alt="${item.title}" onerror="this.src='https://picsum.photos/seed/fallback/400/600'">
        <div class="modal-info">
            <h2>${item.title}</h2>
            <div class="meta">⭐ ${item.rating} | 📅 ${item.year} | ${item.quality}</div>
            <div class="genres">${item.genre.map(g => `<span class="genre-tag">${g}</span>`).join('')}</div>
            <p class="desc">${item.description}</p>
            <p class="cast"><strong>Cast:</strong> ${item.cast}</p>
            <button class="trailer-btn" onclick="openTrailer('${item.trailer}')">▶ Watch Trailer</button>
        </div>
    `;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeDetails() {
    document.getElementById('detailsModal').classList.remove('active');
    document.body.style.overflow = '';
}

function openTrailer(id) {
    document.getElementById('trailerFrame').src = `https://www.youtube.com/embed/${id}?autoplay=1`;
    document.getElementById('trailerModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeTrailer() {
    document.getElementById('trailerFrame').src = '';
    document.getElementById('trailerModal').classList.remove('active');
    document.body.style.overflow = '';
}

document.getElementById('closeDetails')?.addEventListener('click', closeDetails);
document.getElementById('closeTrailer')?.addEventListener('click', closeTrailer);
document.getElementById('detailsModal')?.addEventListener('click', e => { if (e.target === e.currentTarget) closeDetails(); });
document.getElementById('trailerModal')?.addEventListener('click', e => { if (e.target === e.currentTarget) closeTrailer(); });

// Mobile Menu
document.getElementById('hamburgerBtn')?.addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.add('active');
    document.getElementById('mobileOverlay').classList.add('active');
});
document.getElementById('mobileCloseBtn')?.addEventListener('click', closeMobile);
document.getElementById('mobileOverlay')?.addEventListener('click', closeMobile);
function closeMobile() {
    document.getElementById('mobileMenu').classList.remove('active');
    document.getElementById('mobileOverlay').classList.remove('active');
}

// Search Toggle
document.getElementById('searchToggleBtn')?.addEventListener('click', () => {
    document.getElementById('searchBar').classList.toggle('active');
});
document.getElementById('searchCloseBtn')?.addEventListener('click', () => {
    document.getElementById('searchBar').classList.remove('active');
});

// Trending Slider
document.getElementById('trendingPrev')?.addEventListener('click', () => {
    document.getElementById('trendingSlider').scrollBy({ left: -250, behavior: 'smooth' });
});
document.getElementById('trendingNext')?.addEventListener('click', () => {
    document.getElementById('trendingSlider').scrollBy({ left: 250, behavior: 'smooth' });
});

// ESC Key
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        closeDetails();
        closeTrailer();
    }
});

// Init
renderAll();
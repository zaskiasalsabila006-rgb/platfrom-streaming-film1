function smoothScrollTo(targetPosition, duration) {
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;

    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const run = ease(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) { requestAnimationFrame(animation); }
    }

    function ease(t, b, c, d) {
        t /= d; t--; return c * (t * t * t + 1) + b;
    }

    requestAnimationFrame(animation);
}

// Efek blur header saat scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Database Film Lengkap
const movies = [
    { id: 'RXkzaoi1OeY', title: 'Pamali: Tumbal', category: 'Horor Comedy', year: '2022', rating: '8.5', synopsis: 'Sekelompok pemuda melanggar pantangan adat setempat dan harus menghadapi teror mistis yang dibalut dengan unsur komedi gelap.' },
    { id: 'Q7XPjWHC29o', title: '13 The Haunted', category: 'Horor Comedy', year: '2018', rating: '7.2', synopsis: 'Sekelompok vlogger muda mencoba mengalahkan saingan mereka dengan mengunjungi sebuah pulau resor terbengkalai yang memiliki sejarah pembantaian mengerikan.' },
    { id: 'xM7p0sa34bU', title: 'Misteri Rumah Darah', category: 'Horor Comedy', year: '2025', rating: '7.6', synopsis: 'Sebuah tim program televisi misteri mencoba mengungkap rahasia kelam dari sebuah rumah bekas tragedi pembantaian keluarga yang menyimpan energi jahat.' },
    { id: '6q75cs5AHuE', title: 'Pesugihan Sate Gagak', category: 'Horor Comedy', year: '2023', rating: '6.8', synopsis: 'Seorang pedagang sate mencoba pesugihan untuk melariskan dagangannya, namun syarat gaib yang harus dipenuhi malah berujung pada komedi.' },
    
    { id: 'pDvD8g1sYBo', title: 'Rumput Tetangga', category: 'Romance', year: '2019', rating: '7.4', synopsis: 'Kisah cinta rumit ketika seorang wanita menyadari bahwa kehidupan tetangganya terlihat jauh lebih sempurna dari rumah tangganya.' },
    { id: '9QXK-qost28', title: 'Dear Nathan', category: 'Romance', year: '2017', rating: '8.2', synopsis: 'Salma, seorang siswi pindahan baru yang pintar dan tertib, jatuh cinta pada Nathan, murid pria paling bandel dan bermasalah di sekolahnya. Akankah cinta mereka bisa mengubah segalanya?' },
    { id: 'JYnxVy94R3I', title: 'Jelita Sejuba', category: 'Romance', year: '2018', rating: '8.0', synopsis: 'Kisah cinta dan ketegaran hati seorang istri tentara bernama Syarifah di Kepulauan Natuna, yang harus menghadapi tantangan merelakan suaminya mempertaruhkan nyawa demi negara.' },
    { id: 'eivLDdlbNO0', title: 'Surga Tak Dirindukan', category: 'Romance', year: '2015', rating: '8.0', synopsis: 'Kehidupan pernikahan bahagia harus diuji ketika sang suami memutuskan untuk menolong seorang wanita dengan menikahinya secara diam-diam.' },

    { id: 'cs5oMAANMno', title: 'Masha and the Bear', category: 'Kartun', year: '2009', rating: '7.5', synopsis: 'Petualangan seorang gadis kecil yang energik bernama Masha dan teman beruangnya yang penyabar di hutan.' },
    { id: 'PHwmKYtqkDw', title: 'Doraemon', category: 'Kartun', year: '2005', rating: '8.0', synopsis: 'Kucing robot dari abad ke-22 yang datang ke masa lalu dengan kantong ajaibnya untuk membantu Nobita.' },
    { id: '4gLFlQUOHJw', title: 'Larva', category: 'Kartun', year: '2011', rating: '7.3', synopsis: 'Kehidupan komedi dua larva, Merah dan Kuning, yang bertahan hidup dari berbagai kejadian lucu di selokan.' },
    { id: 'w_2u013GMCY', title: 'Shaun the Sheep', category: 'Kartun', year: '2007', rating: '8.2', synopsis: 'Petualangan Shaun, domba pintar yang selalu membawa kawanannya ke dalam situasi konyol dan mengocok perut di peternakan.' },
    
    { id: 'g2ZjZAVUHB4', title: 'Sudut Pandang Otak', category: 'Podcast', year: '2026', rating: '9.0', synopsis: 'Peneliti otak dan perilaku, Dr. Rizky Me Edison, membedah kebiasaan sehari-hari yang diam-diam merusak fungsi otak kita, dan cara meningkatkan kemampuan kognitif tanpa harus kelelahan.' },
    { id: 'tgjIODE54Z8', title: 'Tips Menguasai Public Speaking', category: 'Podcast', year: '2024', rating: '8.5', synopsis: 'Coach Rendy Yusran memberikan rahasia dan tips jitu bagaimana menguasai panggung, mengatur grogi, dan menjadikan public speaking sebagai kunci keberhasilan karir.' },
    { id: 'o70GndiZXqI', title: 'Fenomena Alam Terseram', category: 'Podcast', year: '2026', rating: '8.7', synopsis: 'Pembahasan seru tentang berbagai fenomena alam paling aneh dan mengerikan di dunia, dari Air Terjun Darah, Hujan Hewan, hingga Petir Abadi.' },
    { id: 'a6LQIgzKRoY', title: 'Cara Memandang Masalah', category: 'Podcast', year: '2025', rating: '9.2', synopsis: 'Maudy Ayunda membagikan ulasan buku "Filosofi Teras", menjelaskan bagaimana cara kaum stoa dari Yunani kuno mengatasi emosi negatif dan menata masalah dengan pikiran yang tangguh.' }
];

const movieCarousel = document.getElementById('movie-carousel');
const mainPlayer = document.getElementById('main-player');
const mainTitle = document.getElementById('main-title');

let selectedIndex = -1; 
let currentFilteredMovies = []; 
let activeCategory = 'Semua';

// DATABASE LOCAL STORAGE
let savedMoviesList = JSON.parse(localStorage.getItem('magixSaved')) || [];
let favoriteMoviesList = JSON.parse(localStorage.getItem('magixFavorites')) || [];
let currentModalType = ''; 

// FUNGSI PENCARIAN FILM
const searchInput = document.getElementById('search-input');
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    
    if (query.trim() === '') {
        displayMovies(activeCategory); 
    } else {
        const results = movies.filter(m => 
            m.title.toLowerCase().includes(query) || 
            m.synopsis.toLowerCase().includes(query)
        );
        
        document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
        displayMovies('Search', results);
        
        const categorySection = document.querySelector('.categories');
        smoothScrollTo(categorySection.offsetTop - 100, 800);
    }
});

function displayMovies(filterCategory, customArray = null) {
    movieCarousel.innerHTML = ''; 
    
    if (customArray !== null) {
        currentFilteredMovies = customArray;
    } else {
        currentFilteredMovies = filterCategory === 'Semua' 
            ? movies 
            : movies.filter(m => m.category === filterCategory);
    }

    selectedIndex = -1; 
    document.getElementById('synopsis-section').style.opacity = '0'; 

    if (currentFilteredMovies.length === 0) {
        movieCarousel.innerHTML = '<p style="color: #888; margin: 20px auto;">Film tidak ditemukan...</p>';
        return;
    }

    currentFilteredMovies.forEach((movie, index) => {
        const thumbnailUrl = `https://img.youtube.com/vi/${movie.id}/mqdefault.jpg`;
        const isSaved = savedMoviesList.includes(movie.id);
        const isFavorite = favoriteMoviesList.includes(movie.id);
        
        const saveClass = isSaved ? 'active' : '';
        const favClass = isFavorite ? 'active' : '';
        const saveIcon = isSaved ? '<i class="fa-solid fa-check"></i>' : '<i class="fa-solid fa-plus"></i>'; 
        const favIcon = isFavorite ? '<i class="fa-solid fa-heart"></i>' : '<i class="fa-regular fa-heart"></i>'; 

        const card = document.createElement('div');
        card.className = 'movie-card';
        card.onclick = () => {
            updateSelection(index, true); 
            playMovie(movie.id, movie.title);
        };
        
        card.innerHTML = `
            <div class="img-container">
                <img src="${thumbnailUrl}" alt="${movie.title}">
                <div class="play-overlay"><i class="fa-solid fa-play"></i></div>
            </div>
            <div class="details">
                <h3>${movie.title}</h3>
                <div class="details-footer">
                    <p>${movie.year} <span style="color: #f5c518; margin-left: 5px; font-weight: bold;"><i class="fa-solid fa-star"></i> ${movie.rating}</span></p>
                    <div class="action-group">
                        <div class="aesthetic-btn save-btn ${saveClass}" onclick="toggleAction('${movie.id}', 'save', event)" title="Simpan">${saveIcon}</div>
                        <div class="aesthetic-btn fav-btn ${favClass}" onclick="toggleAction('${movie.id}', 'favorite', event)" title="Favorit">${favIcon}</div>
                    </div>
                </div>
            </div>
        `;
        movieCarousel.appendChild(card);
    });

    const btnLeft = document.querySelector('.scroll-btn.left');
    const btnRight = document.querySelector('.scroll-btn.right');
    const synopsisSection = document.getElementById('synopsis-section');

    if (filterCategory === 'Semua' && customArray === null) {
        movieCarousel.classList.add('three-rows');
        movieCarousel.style.justifyContent = 'flex-start'; 
        btnLeft.style.display = 'none';
        btnRight.style.display = 'none';
        synopsisSection.style.display = 'none'; 
    } else {
        movieCarousel.classList.remove('three-rows');
        if (currentFilteredMovies.length <= 4) {
            movieCarousel.style.justifyContent = 'center';
        } else {
            movieCarousel.style.justifyContent = 'flex-start';
        }

        btnLeft.style.display = 'flex';
        btnRight.style.display = 'flex';
        synopsisSection.style.display = 'flex'; 
    }

    movieCarousel.scrollLeft = 0;
    
    if (currentFilteredMovies.length > 0 && (filterCategory !== 'Semua' || customArray !== null)) {
        updateSelection(0, false); 
    }
}

function toggleAction(movieId, type, event) {
    event.stopPropagation(); 
    const btn = event.target.closest('.aesthetic-btn');
    const isSaveType = type === 'save';
    
    let list = isSaveType ? savedMoviesList : favoriteMoviesList;
    let storageKey = isSaveType ? 'magixSaved' : 'magixFavorites';
    
    const index = list.indexOf(movieId);
    
    if (index > -1) {
        list.splice(index, 1);
        btn.classList.remove('active');
        if (isSaveType) btn.innerHTML = '<i class="fa-solid fa-plus"></i>'; 
        else btn.innerHTML = '<i class="fa-regular fa-heart"></i>';
    } else {
        list.push(movieId);
        btn.classList.add('active');
        if (isSaveType) btn.innerHTML = '<i class="fa-solid fa-check"></i>'; 
        else btn.innerHTML = '<i class="fa-solid fa-heart"></i>';
    }
    
    localStorage.setItem(storageKey, JSON.stringify(list));
    
    if (document.getElementById('list-modal').style.display === 'flex' && currentModalType === type) {
        renderModalContent();
    }
}

function toggleHeroAction(movieId, type, btnElement) {
    const index = savedMoviesList.indexOf(movieId);
    if (index > -1) {
        savedMoviesList.splice(index, 1);
        btnElement.innerHTML = '<i class="fa-solid fa-plus"></i> SIMPAN';
        btnElement.classList.remove('saved');
    } else {
        savedMoviesList.push(movieId);
        btnElement.innerHTML = '<i class="fa-solid fa-check"></i> TERSIMPAN';
        btnElement.classList.add('saved');
    }
    localStorage.setItem('magixSaved', JSON.stringify(savedMoviesList));
    displayMovies(activeCategory); 
}

function openListModal(type) {
    currentModalType = type;
    const titleSpan = document.getElementById('modal-title-type');
    
    if (type === 'save') {
        titleSpan.innerText = 'TERSIMPAN';
    } else {
        titleSpan.innerText = 'FAVORIT';
    }
    document.getElementById('list-modal').style.display = 'flex';
    document.body.style.overflow = 'hidden'; 
    renderModalContent();
}

function closeListModal() {
    document.getElementById('list-modal').style.display = 'none';
    document.body.style.overflow = 'auto'; 
    displayMovies(activeCategory); 
}

function renderModalContent() {
    const container = document.getElementById('list-grid');
    container.innerHTML = '';
    
    const activeList = currentModalType === 'save' ? savedMoviesList : favoriteMoviesList;
    const activeMovies = movies.filter(m => activeList.includes(m.id));

    if (activeMovies.length === 0) {
        const message = currentModalType === 'save' 
            ? 'Belum ada film yang disimpan. Mulai jelajahi dan simpan film favoritmu!' 
            : 'Belum ada film yang disukai. Tambahkan film ke favoritmu sekarang!';
        container.innerHTML = `<div class="empty-msg">${message}</div>`;
        return;
    }

    activeMovies.forEach((movie) => {
        const thumbnailUrl = `https://img.youtube.com/vi/${movie.id}/mqdefault.jpg`;
        const isSaved = savedMoviesList.includes(movie.id);
        const isFavorite = favoriteMoviesList.includes(movie.id);
        const saveClass = isSaved ? 'active' : '';
        const favClass = isFavorite ? 'active' : '';
        const saveIcon = isSaved ? '<i class="fa-solid fa-check"></i>' : '<i class="fa-solid fa-plus"></i>';
        const favIcon = isFavorite ? '<i class="fa-solid fa-heart"></i>' : '<i class="fa-regular fa-heart"></i>';

        const card = document.createElement('div');
        card.className = 'movie-card';
        card.onclick = () => { closeListModal(); playMovie(movie.id, movie.title); };
        card.innerHTML = `
            <div class="img-container">
                <img src="${thumbnailUrl}" alt="${movie.title}">
                <div class="play-overlay"><i class="fa-solid fa-play"></i></div>
            </div>
            <div class="details">
                <h3>${movie.title}</h3>
                <div class="details-footer">
                    <p>${movie.year} <span style="color: #f5c518; margin-left: 5px; font-weight: bold;"><i class="fa-solid fa-star"></i> ${movie.rating}</span></p>
                    <div class="action-group">
                        <div class="aesthetic-btn save-btn ${saveClass}" onclick="toggleAction('${movie.id}', 'save', event)" title="Simpan">${saveIcon}</div>
                        <div class="aesthetic-btn fav-btn ${favClass}" onclick="toggleAction('${movie.id}', 'favorite', event)" title="Favorit">${favIcon}</div>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function updateSelection(index, allowAutoScroll = false) {
    const cards = document.querySelectorAll('.carousel-wrapper .movie-card');
    cards.forEach(c => c.classList.remove('selected'));
    
    if (cards[index]) {
        cards[index].classList.add('selected');
        const containerWidth = movieCarousel.clientWidth;
        const cardOffsetLeft = cards[index].offsetLeft;
        const cardWidth = cards[index].clientWidth;
        const scrollPos = cardOffsetLeft - (containerWidth / 2) + (cardWidth / 2);
        
        movieCarousel.scroll({ left: scrollPos, behavior: 'smooth' });
        selectedIndex = index;

        const selectedMovie = currentFilteredMovies[index];
        document.getElementById('synopsis-img').src = `https://img.youtube.com/vi/${selectedMovie.id}/hqdefault.jpg`; 
        document.getElementById('synopsis-title-display').innerText = selectedMovie.title;
        document.getElementById('synopsis-rating').innerHTML = `<i class="fa-solid fa-star"></i> ${selectedMovie.rating}`;
        document.getElementById('synopsis-year').innerText = `Rilis: ${selectedMovie.year} | ${selectedMovie.category}`;
        document.getElementById('synopsis-desc').innerText = selectedMovie.synopsis;

        document.getElementById('btn-go-movie').onclick = () => { playMovie(selectedMovie.id, selectedMovie.title); };
        
        const synopsisSection = document.getElementById('synopsis-section');
        synopsisSection.style.opacity = '1';

        if (allowAutoScroll) {
            setTimeout(() => {
                const rect = synopsisSection.getBoundingClientRect();
                const offset = 40; 
                
                if (rect.bottom > window.innerHeight) {
                    window.scrollBy({
                        top: rect.bottom - window.innerHeight + offset,
                        left: 0,
                        behavior: 'smooth'
                    });
                }
            }, 150);
        }
    }
}

// LOGIKA PEMUTARAN VIDEO MENGGUNAKAN STANDAR PALING AMAN UNTUK LOKAL
function playMovie(videoId, title) {
    const currentOrigin = window.location.origin !== "null" ? window.location.origin : "https://www.youtube.com";
    mainPlayer.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&origin=${currentOrigin}`;
    
    const playerContainer = document.getElementById('player-container');
    playerContainer.style.display = 'block';
    
    try {
        if (playerContainer.requestFullscreen) { playerContainer.requestFullscreen(); } 
        else if (playerContainer.webkitRequestFullscreen) { playerContainer.webkitRequestFullscreen(); } 
        else if (playerContainer.msRequestFullscreen) { playerContainer.msRequestFullscreen(); }
    } catch (error) {
        console.log("Browser tidak mendukung auto-fullscreen: ", error);
    }

    smoothScrollTo(0, 500);
}

function closePlayer() {
    try {
        if (document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement) {
            if (document.exitFullscreen) { document.exitFullscreen(); } 
            else if (document.webkitExitFullscreen) { document.webkitExitFullscreen(); } 
            else if (document.msExitFullscreen) { document.msExitFullscreen(); }
        }
    } catch (error) {
        console.log("Exit fullscreen error: ", error);
    }
    
    document.getElementById('player-container').style.display = 'none';
    document.getElementById('main-player').src = ''; 
}

function filterMovies(category) {
    if (activeCategory === category && document.getElementById('search-input').value === '') return; 
    
    document.getElementById('search-input').value = '';

    activeCategory = category;
    const buttons = document.querySelectorAll('.category-btn');
    buttons.forEach(btn => {
        if(btn.innerText.toLowerCase() === category.toLowerCase()) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    displayMovies(category);

    const categorySection = document.querySelector('.categories');
    smoothScrollTo(categorySection.offsetTop - 100, 800);
}

function scrollCarousel(direction) {
    const cards = document.querySelectorAll('.carousel-wrapper .movie-card');
    if (cards.length === 0) return;

    if (selectedIndex === -1) { selectedIndex = direction > 0 ? 0 : cards.length - 1; }

    let nextIndex = selectedIndex + direction;
    // Urutan navigasi Kategori disesuaikan karena Action dihapus
    const categoriesList = ['Semua', 'Horor Comedy', 'Romance', 'Kartun', 'Podcast'];
    let currentCatIndex = categoriesList.findIndex(c => c.toLowerCase() === activeCategory.toLowerCase());

    if (nextIndex >= cards.length) {
        if (currentCatIndex + 1 < categoriesList.length) {
            filterMovies(categoriesList[currentCatIndex + 1]);
        } else {
            selectedIndex = 0;
            updateSelection(selectedIndex, true); 
            const categorySection = document.querySelector('.categories');
            smoothScrollTo(categorySection.offsetTop - 100, 800);
        }
    } else if (nextIndex < 0) {
        if (currentCatIndex - 1 >= 0) {
            let prevCatIndex = currentCatIndex - 1;
            filterMovies(categoriesList[prevCatIndex]);
            if (categoriesList[prevCatIndex] !== 'Semua') {
                const newCards = document.querySelectorAll('.carousel-wrapper .movie-card');
                if (newCards.length > 0) { updateSelection(newCards.length - 1, true); }
            }
        } else {
            selectedIndex = cards.length - 1;
            updateSelection(selectedIndex, true); 
            const categorySection = document.querySelector('.categories');
            smoothScrollTo(categorySection.offsetTop - 100, 800);
        }
    } else {
        selectedIndex = nextIndex;
        updateSelection(selectedIndex, true); 
    }
}

window.onload = function() {
    if (savedMoviesList.includes('RXkzaoi1OeY')) {
        const heroBtn = document.querySelector('.btn-mylist');
        heroBtn.innerHTML = '<i class="fa-solid fa-check"></i> TERSIMPAN';
        heroBtn.classList.add('saved');
    }
};

displayMovies('Semua');
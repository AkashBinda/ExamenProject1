document.addEventListener('DOMContentLoaded', async () => {
    const container = document.querySelector('.game-grid');
    const platformButtons = document.querySelectorAll('.platform-btn');
    const difficultyButtons = document.querySelectorAll('input[name="difficulty"]');

    let games = [];

    // FETCH ESCAPE GAMES
    try {
        const res = await fetch('../api/get_escape_games.php');
        games = await res.json();
        renderGames(games);
    } catch (err) {
        console.error('Failed to load escape games:', err);
    }

    function renderGames(gamesList) {
        container.innerHTML = '';

        gamesList.forEach(game => {
            const card = document.createElement('div');
            card.className = 'game-card';
            card.dataset.platform = game.platform;
            card.dataset.difficulty = game.difficulty;

            card.innerHTML = `
                <img src="${game.image}" alt="${game.title}">
                <div class="info-icon" onclick="openModal('${game.game_id}-modal')">
                    <img src="../fotos/Info.svg">
                </div>

                <div class="game-info">
                    <div class="game-title">${game.title}</div>

                    <div class="sliders">
                        ${createSlider('Avontuur', game.slider_avontuur)}
                        ${createSlider('Actie', game.slider_actie)}
                        ${createSlider('Puzzelen', game.slider_puzzelen)}
                    </div>

                    <div class="game-details">
                        ${game.spelers} spelers | ${game.speeltijd} min<br>
                        ${game.verhaal}
                    </div>

                    <a class="btn" onclick="openTrailerModal('${game.game_id}-trailer')">
                        Bekijk de trailer
                    </a>
                </div>
            `;
            container.appendChild(card);

            createInfoModal(game);
            createTrailerModal(game);
        });
    }

    function createSlider(label, value) {
        return `
            <div class="slider-item">
                <span class="slider-label">${label}</span>
                <input type="range" min="0" max="10" value="${value}" disabled>
            </div>
        `;
    }

    function createInfoModal(game) {
        const modal = document.createElement('div');
        modal.id = `${game.game_id}-modal`;
        modal.className = 'info-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <button class="close-btn" onclick="closeModal('${modal.id}')">&times;</button>
                <h2>${game.title}</h2>
                <p><strong>Verhaal:</strong> ${game.verhaal}</p>
                <p><strong>Spelers:</strong> ${game.spelers}</p>
                <p><strong>Speeltijd:</strong> ${game.speeltijd} min</p>
                <p><strong>Leeftijd:</strong> ${game.leeftijd}</p>
            </div>
        `;
        document.body.appendChild(modal);
    }

    function createTrailerModal(game) {
        const modal = document.createElement('div');
        modal.id = `${game.game_id}-trailer`;
        modal.className = 'trailer-modal';
        modal.innerHTML = `
            <div class="trailer-modal-content">
                <video controls>
                    <source src="${game.trailer}" type="video/mp4">
                </video>
            </div>
        `;
        document.body.appendChild(modal);
    }

    function applyFilters() {
        const difficulty = document.querySelector('input[name="difficulty"]:checked')?.value;
        const platforms = [...document.querySelectorAll('.platform-btn.selected')]
            .map(b => b.textContent.toLowerCase());

        document.querySelectorAll('.game-card').forEach(card => {
            const show =
                (!difficulty || card.dataset.difficulty === difficulty) &&
                (!platforms.length || !platforms.includes(card.dataset.platform));
            card.classList.toggle('hidden', !show);
        });
    }

    platformButtons.forEach(btn =>
        btn.addEventListener('click', () => {
            btn.classList.toggle('selected');
            applyFilters();
        })
    );

    difficultyButtons.forEach(btn =>
        btn.addEventListener('change', applyFilters)
    );
});

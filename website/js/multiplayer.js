document.addEventListener('DOMContentLoaded', async () => {
    const container = document.querySelector('.multiplayer-game-grid');
    const optionButtons = document.querySelectorAll('.option-btn');

    let games = [];

    try {
        const res = await fetch('../api/get_multiplayer_games.php');
        games = await res.json();
        renderGames(games);
    } catch (err) {
        console.error('Failed to load multiplayer games:', err);
    }

    function renderGames(list) {
        container.innerHTML = '';

        list.forEach(game => {
            const card = document.createElement('div');
            card.className = 'multiplayer-game-card';
            card.dataset.category = game.category;

            card.innerHTML = `
                <img src="${game.image}">
                <div class="game-info">
                    <div class="game-title">${game.title}</div>
                    <a class="btn" onclick="openTrailerModal('${game.game_id}-trailer')">
                        Bekijk trailer
                    </a>
                </div>
            `;
            container.appendChild(card);

            createTrailerModal(game);
        });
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

    optionButtons.forEach(btn =>
        btn.addEventListener('click', () => {
            btn.classList.toggle('selected');
            applyFilter();
        })
    );

    function applyFilter() {
        const selected = [...document.querySelectorAll('.option-btn.selected')]
            .map(b => b.classList[1]);

        document.querySelectorAll('.multiplayer-game-card').forEach(card => {
            const show = !selected.length || !selected.includes(card.dataset.category);
            card.style.display = show ? 'block' : 'none';
        });
    }
});

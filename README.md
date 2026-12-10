<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
    <meta name="theme-color" content="#1a1e2b">
    <meta name="description" content="Крестики-нолики с ботом — 4 уровня сложности, офлайн">

    <meta name="mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
    <meta name="apple-mobile-web-app-title" content="Крестики-нолики">
    <meta name="application-name" content="Крестики-нолики">

    <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%231a1e2b'/%3E%3Ctext x='50' y='72' font-size='60' text-anchor='middle' fill='%236eb5ff' font-weight='bold'%3E%E2%9C%95%3C/text%3E%3C/svg%3E">
    <link rel="apple-touch-icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 180 180'%3E%3Crect width='180' height='180' rx='40' fill='%231a1e2b'/%3E%3Ctext x='90' y='130' font-size='110' text-anchor='middle' fill='%236eb5ff' font-weight='bold'%3E%E2%9C%95%3C/text%3E%3C/svg%3E">
    <link rel="manifest" href='data:application/manifest+json,%7B%22name%22%3A%22Tic%20Tac%20Toe%20Bot%22%2C%22short_name%22%3A%22TicTacToe%22%2C%22start_url%22%3A%22.%22%2C%22display%22%3A%22standalone%22%2C%22orientation%22%3A%22portrait%22%2C%22background_color%22%3A%22%231a1e2b%22%2C%22theme_color%22%3A%22%231a1e2b%22%7D'>

    <title>Крестики-нолики | Бот</title>

    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            user-select: none;
            -webkit-user-select: none;
            -webkit-tap-highlight-color: transparent;
        }

        html, body { height: 100%; }

        body {
            background: linear-gradient(145deg, #1a1e2b 0%, #2d3447 100%);
            min-height: 100vh;
            min-height: 100dvh;
            display: flex;
            justify-content: center;
            align-items: center;
            font-family: 'Segoe UI', Roboto, system-ui, -apple-system, sans-serif;
            padding: calc(12px + env(safe-area-inset-top)) calc(12px + env(safe-area-inset-right)) calc(12px + env(safe-area-inset-bottom)) calc(12px + env(safe-area-inset-left));
            touch-action: manipulation;
            overflow: hidden;
        }

        .game-container {
            background: rgba(255, 255, 255, 0.06);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border-radius: 40px;
            padding: 18px 18px 28px;
            box-shadow: 0 30px 50px rgba(0, 0, 0, 0.5), inset 0 1px 4px rgba(255, 255, 255, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.08);
            width: 100%;
            max-width: 480px;
            position: relative;
        }

        /* Верхняя панель */
        .top-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 12px;
            gap: 8px;
        }

        .game-title {
            font-size: 1.05rem;
            font-weight: 700;
            color: #eef3ff;
            letter-spacing: 0.3px;
            background: linear-gradient(90deg, #6eb5ff, #ff8a7a);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            white-space: nowrap;
        }

        .toolbar {
            display: flex;
            gap: 5px;
            flex-shrink: 0;
        }

        .tool-btn {
            width: 34px;
            height: 34px;
            border-radius: 50%;
            border: 1px solid rgba(255, 255, 255, 0.12);
            background: rgba(255, 255, 255, 0.06);
            color: #eef3ff;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.9rem;
            transition: all 0.2s ease;
            flex-shrink: 0;
            padding: 0;
        }

        .tool-btn:hover { background: rgba(255, 255, 255, 0.15); transform: scale(1.08); }
        .tool-btn:active { transform: scale(0.92); }
        .tool-btn.hidden { display: none; }
        .tool-btn.muted { opacity: 0.35; }

        /* Переключатель режима игры */
        .mode-tabs {
            display: flex;
            gap: 6px;
            margin-bottom: 14px;
            background: rgba(0, 0, 0, 0.2);
            padding: 5px;
            border-radius: 100px;
        }

        .mode-tab {
            flex: 1;
            padding: 10px 6px;
            border: none;
            border-radius: 100px;
            background: transparent;
            color: #8899bb;
            font-size: 0.82rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s cubic-bezier(0.2, 0.9, 0.4, 1);
            white-space: nowrap;
        }

        .mode-tab.active {
            background: linear-gradient(135deg, rgba(110, 181, 255, 0.25), rgba(255, 138, 122, 0.25));
            color: #fff;
            box-shadow: 0 4px 15px rgba(110, 181, 255, 0.3);
            transform: scale(1.02);
        }

        /* Выбор сложности */
        .difficulty-selector {
            display: none;
            grid-template-columns: repeat(4, 1fr);
            gap: 6px;
            margin-bottom: 14px;
            animation: fadeSlideIn 0.3s ease;
        }

        .difficulty-selector.active { display: grid; }

        .diff-btn {
            padding: 9px 4px;
            border-radius: 12px;
            border: 1px solid rgba(255, 255, 255, 0.1);
            background: rgba(255, 255, 255, 0.04);
            color: #8899bb;
            font-size: 0.72rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.25s ease;
            text-align: center;
            line-height: 1.2;
        }

        .diff-btn:hover { background: rgba(255, 255, 255, 0.1); color: #ccd6ee; }

        .diff-btn.active {
            background: linear-gradient(135deg, rgba(110, 181, 255, 0.3), rgba(255, 138, 122, 0.3));
            color: #fff;
            border-color: rgba(255, 215, 100, 0.5);
            box-shadow: 0 0 15px rgba(110, 181, 255, 0.3);
        }

        .diff-btn[data-diff="legendary"].active {
            background: linear-gradient(135deg, rgba(255, 215, 100, 0.3), rgba(255, 138, 122, 0.3));
            border-color: #ffd764;
            box-shadow: 0 0 20px rgba(255, 215, 100, 0.5);
        }

        @keyframes fadeSlideIn {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        /* Панель игроков */
        .status-panel {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 16px;
            padding: 0 6px;
            gap: 8px;
        }

        .player-badge {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 8px 16px;
            border-radius: 100px;
            background: rgba(255, 255, 255, 0.05);
            transition: all 0.35s cubic-bezier(0.2, 0.9, 0.4, 1);
            border: 2px solid transparent;
            opacity: 0.5;
            transform: scale(0.95);
            flex: 1;
            justify-content: center;
        }

        .player-badge.active {
            opacity: 1;
            transform: scale(1);
            background: rgba(255, 215, 100, 0.12);
            border-color: #ffd764;
            box-shadow: 0 0 20px rgba(255, 215, 100, 0.3);
        }

        .player-badge.active .mark { text-shadow: 0 0 12px currentColor; }

        .player-badge .mark {
            font-size: 1.7rem;
            font-weight: 700;
            transition: 0.3s;
        }

        .mark.x-mark { color: #6eb5ff; }
        .mark.o-mark { color: #ff8a7a; }

        .player-name {
            font-size: 0.95rem;
            font-weight: 600;
            letter-spacing: 0.3px;
            color: #eef3ff;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        /* Сообщение */
        .message {
            text-align: center;
            color: #ffd764;
            font-weight: 500;
            font-size: 1.05rem;
            min-height: 1.7rem;
            margin-bottom: 12px;
            letter-spacing: 0.3px;
            transition: 0.3s;
        }

        /* Поле */
        .board {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 14px;
            aspect-ratio: 1 / 1;
            width: 100%;
            max-width: 360px;
            margin: 0 auto 22px;
        }

        .cell {
            background: rgba(20, 28, 45, 0.8);
            border-radius: 24px;
            box-shadow: 0 10px 0 #0b0f17, 0 8px 18px rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 4.5rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.12s ease;
            border: 1px solid rgba(255, 255, 255, 0.06);
            transform: translateY(-4px);
            color: white;
            text-shadow: 0 4px 10px rgba(0, 0, 0, 0.6);
            will-change: transform;
            animation: cellAppear 0.3s ease backwards;
        }

        .cell:nth-child(1) { animation-delay: 0.02s; }
        .cell:nth-child(2) { animation-delay: 0.06s; }
        .cell:nth-child(3) { animation-delay: 0.10s; }
        .cell:nth-child(4) { animation-delay: 0.14s; }
        .cell:nth-child(5) { animation-delay: 0.18s; }
        .cell:nth-child(6) { animation-delay: 0.22s; }
        .cell:nth-child(7) { animation-delay: 0.26s; }
        .cell:nth-child(8) { animation-delay: 0.30s; }
        .cell:nth-child(9) { animation-delay: 0.34s; }

        @keyframes cellAppear {
            0% { opacity: 0; transform: scale(0.8) translateY(20px); }
            100% { opacity: 1; transform: scale(1) translateY(-4px); }
        }

        .cell:hover:not(.x):not(.o):not(.disabled) {
            background: #2a3448;
            transform: translateY(-6px);
            box-shadow: 0 14px 0 #0b0f17, 0 10px 26px rgba(0, 0, 0, 0.6);
        }

        .cell:active:not(.x):not(.o):not(.disabled) {
            transform: translateY(0px);
            box-shadow: 0 4px 0 #0b0f17, 0 8px 16px rgba(0, 0, 0, 0.5);
        }

        .cell.x {
            color: #6eb5ff;
            background: rgba(110, 181, 255, 0.08);
            text-shadow: 0 0 20px #3a7bd5, 0 4px 10px rgba(0, 0, 0, 0.6);
            animation: markPop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .cell.o {
            color: #ff8a7a;
            background: rgba(255, 138, 122, 0.08);
            text-shadow: 0 0 20px #d95b4a, 0 4px 10px rgba(0, 0, 0, 0.6);
            animation: markPop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @keyframes markPop {
            0% { transform: scale(0.3) translateY(-4px); opacity: 0.5; }
            80% { transform: scale(1.1) translateY(-4px); }
            100% { transform: scale(1) translateY(-4px); }
        }

        .cell.win-highlight {
            animation: winGlow 0.9s infinite alternate ease-in-out;
            border-color: #ffe484;
            background: rgba(255, 215, 100, 0.15);
        }

        @keyframes winGlow {
            0% { box-shadow: 0 10px 0 #0b0f17, 0 0 10px #ffe484; }
            100% { box-shadow: 0 10px 0 #0b0f17, 0 0 30px #ffd966; }
        }

        .cell.disabled { cursor: default; pointer-events: none; }

        .cell.thinking {
            animation: thinkingPulse 0.8s infinite ease-in-out;
        }

        @keyframes thinkingPulse {
            0%, 100% { box-shadow: 0 10px 0 #0b0f17, 0 0 0 rgba(255, 215, 100, 0); }
            50% { box-shadow: 0 10px 0 #0b0f17, 0 0 20px rgba(255, 215, 100, 0.6); }
        }

        .reset-btn {
            display: block;
            width: fit-content;
            margin: 0 auto;
            padding: 14px 40px;
            font-size: 1.15rem;
            font-weight: 600;
            background: rgba(255, 255, 255, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.25);
            color: #f0f4ff;
            border-radius: 60px;
            cursor: pointer;
            backdrop-filter: blur(8px);
            transition: all 0.3s cubic-bezier(0.2, 0.9, 0.4, 1);
            letter-spacing: 0.8px;
            box-shadow: 0 10px 24px -8px rgba(0, 0, 0, 0.6);
        }

        .reset-btn:hover {
            background: rgba(255, 255, 255, 0.2);
            transform: scale(1.02);
            border-color: #ffd764;
            box-shadow: 0 0 26px rgba(255, 215, 100, 0.4);
        }

        .reset-btn:active { transform: scale(0.97); }

        /* Тосты */
        .toast {
            position: fixed;
            bottom: calc(24px + env(safe-area-inset-bottom));
            left: 50%;
            transform: translateX(-50%) translateY(100px);
            background: rgba(20, 28, 45, 0.95);
            color: #eef3ff;
            padding: 12px 22px;
            border-radius: 100px;
            font-size: 0.9rem;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
            border: 1px solid rgba(255, 215, 100, 0.3);
            opacity: 0;
            transition: all 0.35s cubic-bezier(0.2, 0.9, 0.4, 1);
            z-index: 1000;
            pointer-events: none;
            max-width: 90vw;
            text-align: center;
        }

        .toast.show {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }

        @media (max-width: 420px) {
            .game-container { padding: 14px 14px 24px; border-radius: 32px; }
            .board { gap: 10px; }
            .cell { font-size: 3.6rem; border-radius: 18px; }
            .player-badge { padding: 7px 12px; gap: 8px; }
            .player-badge .mark { font-size: 1.4rem; }
            .player-name { font-size: 0.85rem; }
            .game-title { font-size: 0.95rem; }
            .tool-btn { width: 30px; height: 30px; font-size: 0.8rem; }
            .mode-tab { font-size: 0.75rem; padding: 9px 4px; }
            .diff-btn { font-size: 0.65rem; padding: 8px 3px; }
        }
    </style>
</head>
<body>
    <div class="game-container">
        <div class="top-bar">
            <div class="game-title">Крестики-нолики</div>
            <div class="toolbar">
                <button class="tool-btn" id="soundBtn" title="Звук" aria-label="Звук">🔊</button>
                <button class="tool-btn" id="fullscreenBtn" title="Полный экран" aria-label="Полный экран">⛶</button>
                <button class="tool-btn" id="downloadBtn" title="Скачать игру" aria-label="Скачать">💾</button>
                <button class="tool-btn hidden" id="installBtn" title="Установить" aria-label="Установить">📲</button>
            </div>
        </div>

        <!-- Выбор режима -->
        <div class="mode-tabs">
            <button class="mode-tab active" data-mode="bot">🤖 С ботом</button>
            <button class="mode-tab" data-mode="friend">👥 На двоих</button>
        </div>

        <!-- Выбор сложности -->
        <div class="difficulty-selector active" id="difficultySelector">
            <button class="diff-btn" data-diff="easy">😊 Лёгкий</button>
            <button class="diff-btn active" data-diff="medium">😐 Средний</button>
            <button class="diff-btn" data-diff="hard">😈 Тяжёлый</button>
            <button class="diff-btn" data-diff="legendary">👑 Легенда</button>
        </div>

        <div class="status-panel">
            <div class="player-badge active" id="playerX">
                <span class="mark x-mark">✕</span>
                <span class="player-name" id="playerXName">Вы</span>
            </div>
            <div class="player-badge" id="playerO">
                <span class="mark o-mark">◯</span>
                <span class="player-name" id="playerOName">Бот</span>
            </div>
        </div>

        <div class="message" id="message">Ваш ход (✕)</div>

        <div class="board" id="board">
            <div class="cell" data-index="0"></div>
            <div class="cell" data-index="1"></div>
            <div class="cell" data-index="2"></div>
            <div class="cell" data-index="3"></div>
            <div class="cell" data-index="4"></div>
            <div class="cell" data-index="5"></div>
            <div class="cell" data-index="6"></div>
            <div class="cell" data-index="7"></div>
            <div class="cell" data-index="8"></div>
        </div>

        <button class="reset-btn" id="resetBtn">Новая игра</button>
    </div>

    <div class="toast" id="toast"></div>

    <script>
    (function() {
        'use strict';

        // ============ СОСТОЯНИЕ ============
        const State = {
            board: ['', '', '', '', '', '', '', '', ''],
            currentPlayer: 'X',
            gameActive: true,
            mode: 'bot',          // 'bot' | 'friend'
            difficulty: 'medium', // 'easy' | 'medium' | 'hard' | 'legendary'
            botThinking: false,
        };

        // ============ DOM ============
        const els = {
            boardEl: document.getElementById('board'),
            cells: document.querySelectorAll('.cell'),
            message: document.getElementById('message'),
            resetBtn: document.getElementById('resetBtn'),
            playerXBadge: document.getElementById('playerX'),
            playerOBadge: document.getElementById('playerO'),
            playerXName: document.getElementById('playerXName'),
            playerOName: document.getElementById('playerOName'),
            difficultySelector: document.getElementById('difficultySelector'),
            modeTabs: document.querySelectorAll('.mode-tab'),
            diffBtns: document.querySelectorAll('.diff-btn'),
            toast: document.getElementById('toast'),
        };

        const WIN_PATTERNS = [
            [0,1,2],[3,4,5],[6,7,8],
            [0,3,6],[1,4,7],[2,5,8],
            [0,4,8],[2,4,6]
        ];
        const SYMBOLS = { 'X': '✕', 'O': '◯' };

        // ============ ЗВУК ============
        let soundEnabled = true;
        let audioCtx = null;

        function initAudio() {
            if (!audioCtx) {
                try {
                    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                } catch (e) { return false; }
            }
            if (audioCtx.state === 'suspended') audioCtx.resume();
            return true;
        }

        function playTone(freq, duration, type, volume) {
            if (!soundEnabled || !initAudio()) return;
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = type || 'sine';
            osc.frequency.value = freq;
            const now = audioCtx.currentTime;
            gain.gain.setValueAtTime(0, now);
            gain.gain.linearRampToValueAtTime(volume || 0.08, now + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(now);
            osc.stop(now + duration);
        }

        function playMoveSound() {
            playTone(660, 0.08, 'sine', 0.06);
            setTimeout(() => playTone(880, 0.06, 'sine', 0.04), 30);
        }

        function playBotSound() {
            playTone(440, 0.1, 'triangle', 0.05);
        }

        function playWinSound() {
            [523, 659, 784, 1047].forEach((f, i) => {
                setTimeout(() => playTone(f, 0.35, 'triangle', 0.07), i * 110);
            });
        }

        function playLoseSound() {
            [392, 330, 262].forEach((f, i) => {
                setTimeout(() => playTone(f, 0.4, 'sine', 0.06), i * 150);
            });
        }

        function playDrawSound() {
            playTone(440, 0.2, 'sine', 0.06);
            setTimeout(() => playTone(330, 0.3, 'sine', 0.05), 100);
        }

        function vibrate(pattern) {
            if (navigator.vibrate) {
                try { navigator.vibrate(pattern); } catch (e) {}
            }
        }

        // ============ ТОСТЫ ============
        let toastTimeout;
        function showToast(text) {
            els.toast.textContent = text;
            els.toast.classList.add('show');
            clearTimeout(toastTimeout);
            toastTimeout = setTimeout(() => els.toast.classList.remove('show'), 2600);
        }

        // ============ ИГРОВАЯ ЛОГИКА ============
        function updateActivePlayerBadge() {
            if (!State.gameActive) return;
            if (State.currentPlayer === 'X') {
                els.playerXBadge.classList.add('active');
                els.playerOBadge.classList.remove('active');
            } else {
                els.playerOBadge.classList.add('active');
                els.playerXBadge.classList.remove('active');
            }
        }

        function clearActiveBadges() {
            els.playerXBadge.classList.remove('active');
            els.playerOBadge.classList.remove('active');
        }

        function highlightWinningCells(indices) {
            if (!indices) return;
            indices.forEach(idx => els.cells[idx].classList.add('win-highlight'));
        }

        function checkWinner() {
            for (let pattern of WIN_PATTERNS) {
                const [a, b, c] = pattern;
                if (State.board[a] && State.board[a] === State.board[b] && State.board[a] === State.board[c]) {
                    return { winner: State.board[a], line: pattern };
                }
            }
            return null;
        }

        function isDraw() {
            return State.board.every(c => c !== '');
        }

        function placeMark(index, player) {
            State.board[index] = player;
            const cell = els.cells[index];
            cell.textContent = SYMBOLS[player];
            cell.classList.add(player === 'X' ? 'x' : 'o');
        }

        function finishGame(result) {
            State.gameActive = false;
            clearActiveBadges();
            els.cells.forEach(c => c.classList.add('disabled'));

            if (result) {
                highlightWinningCells(result.line);
                const winner = result.winner;

                if (State.mode === 'bot') {
                    if (winner === 'X') {
                        els.message.textContent = '🏆 Вы победили!';
                        playWinSound();
                        vibrate([80, 40, 80, 40, 200]);
                    } else {
                        els.message.textContent = '💀 Бот победил';
                        playLoseSound();
                        vibrate([200, 100, 200]);
                    }
                } else {
                    els.message.textContent = `🏆 Победил ${winner === 'X' ? 'Игрок 1' : 'Игрок 2'}!`;
                    playWinSound();
                    vibrate([80, 40, 80, 40, 200]);
                }
            } else {
                els.message.textContent = '🤝 Ничья!';
                playDrawSound();
                vibrate([50, 30, 50]);
            }
        }

        function afterMove() {
            const result = checkWinner();
            if (result) { finishGame(result); return; }
            if (isDraw()) { finishGame(null); return; }

            State.currentPlayer = State.currentPlayer === 'X' ? 'O' : 'X';
            updateActivePlayerBadge();

            if (State.mode === 'bot') {
                if (State.currentPlayer === 'O') {
                    els.message.textContent = 'Бот думает...';
                    scheduleBotMove();
                } else {
                    els.message.textContent = 'Ваш ход (✕)';
                }
            } else {
                els.message.textContent = `Ход ${State.currentPlayer === 'X' ? 'Игрока 1 (✕)' : 'Игрока 2 (◯)'}`;
            }
        }

        function handleCellClick(e) {
            const cell = e.target.closest('.cell');
            if (!cell) return;
            const index = parseInt(cell.dataset.index, 10);

            if (!State.gameActive || State.botThinking) return;
            if (State.board[index] !== '') return;

            // В режиме с ботом человек ходит только за X
            if (State.mode === 'bot' && State.currentPlayer !== 'X') return;

            placeMark(index, State.currentPlayer);
            playMoveSound();
            vibrate(25);
            afterMove();
        }

        // ============ БОТ ============
        function getEmptyCells(board) {
            const empty = [];
            for (let i = 0; i < 9; i++) if (board[i] === '') empty.push(i);
            return empty;
        }

        // Проверить, может ли игрок выиграть следующим ходом
        function findWinningMove(board, player) {
            for (let pattern of WIN_PATTERNS) {
                const [a, b, c] = pattern;
                const vals = [board[a], board[b], board[c]];
                const playerCount = vals.filter(v => v === player).length;
                const emptyCount = vals.filter(v => v === '').length;
                if (playerCount === 2 && emptyCount === 1) {
                    if (board[a] === '') return a;
                    if (board[b] === '') return b;
                    if (board[c] === '') return c;
                }
            }
            return -1;
        }

        function randomChoice(arr) {
            return arr[Math.floor(Math.random() * arr.length)];
        }

        // Минимакс с альфа-бета отсечением. Возвращает оценку позиции.
        function minimax(board, depth, isMaximizing, alpha, beta, botPlayer, humanPlayer) {
            const result = checkWinnerOnBoard(board);
            if (result === botPlayer) return 10 - depth;
            if (result === humanPlayer) return depth - 10;
            if (board.every(c => c !== '')) return 0;

            if (isMaximizing) {
                let best = -Infinity;
                for (let i = 0; i < 9; i++) {
                    if (board[i] === '') {
                        board[i] = botPlayer;
                        const score = minimax(board, depth + 1, false, alpha, beta, botPlayer, humanPlayer);
                        board[i] = '';
                        best = Math.max(best, score);
                        alpha = Math.max(alpha, score);
                        if (beta <= alpha) break;
                    }
                }
                return best;
            } else {
                let best = Infinity;
                for (let i = 0; i < 9; i++) {
                    if (board[i] === '') {
                        board[i] = humanPlayer;
                        const score = minimax(board, depth + 1, true, alpha, beta, botPlayer, humanPlayer);
                        board[i] = '';
                        best = Math.min(best, score);
                        beta = Math.min(beta, score);
                        if (beta <= alpha) break;
                    }
                }
                return best;
            }
        }

        function checkWinnerOnBoard(board) {
            for (let pattern of WIN_PATTERNS) {
                const [a, b, c] = pattern;
                if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                    return board[a];
                }
            }
            return null;
        }

        // Оптимальный ход через минимакс
        function getBestMove(board, botPlayer, humanPlayer) {
            let bestScore = -Infinity;
            let bestMove = -1;
            const boardCopy = board.slice();

            for (let i = 0; i < 9; i++) {
                if (boardCopy[i] === '') {
                    boardCopy[i] = botPlayer;
                    const score = minimax(boardCopy, 0, false, -Infinity, Infinity, botPlayer, humanPlayer);
                    boardCopy[i] = '';
                    if (score > bestScore) {
                        bestScore = score;
                        bestMove = i;
                    }
                }
            }
            return bestMove;
        }

        // Выбор хода бота в зависимости от сложности
        function chooseBotMove() {
            const board = State.board;
            const empty = getEmptyCells(board);
            if (empty.length === 0) return -1;

            const bot = 'O';
            const human = 'X';
            const diff = State.difficulty;

            // ---- ЛЁГКИЙ: 85% случайных ходов, 15% умных ----
            if (diff === 'easy') {
                if (Math.random() < 0.85) return randomChoice(empty);
                // немного умного: блокировка или центр
                const block = findWinningMove(board, human);
                if (block !== -1 && Math.random() < 0.5) return block;
                return randomChoice(empty);
            }

            // ---- СРЕДНИЙ: блокирует и выигрывает, но не идеален ----
            if (diff === 'medium') {
                // 1. Выиграть, если можно
                const win = findWinningMove(board, bot);
                if (win !== -1) return win;
                // 2. Заблокировать игрока
                const block = findWinningMove(board, human);
                if (block !== -1) return block;
                // 3. Иначе — случайно (с небольшим предпочтением центра/углов)
                if (board[4] === '' && Math.random() < 0.4) return 4;
                const corners = [0, 2, 6, 8].filter(i => board[i] === '');
                if (corners.length && Math.random() < 0.3) return randomChoice(corners);
                return randomChoice(empty);
            }

            // ---- ТЯЖЁЛЫЙ: минимакс, но с 10% ошибок ----
            if (diff === 'hard') {
                if (Math.random() < 0.10) {
                    // сознательная ошибка
                    const block = findWinningMove(board, human);
                    const win = findWinningMove(board, bot);
                    // не выигрывает и не блокирует
                    const candidates = empty.filter(i => i !== win && i !== block);
                    if (candidates.length) return randomChoice(candidates);
                }
                return getBestMove(board, bot, human);
            }

            // ---- ЛЕГЕНДАРНЫЙ: идеальный минимакс без ошибок ----
            if (diff === 'legendary') {
                return getBestMove(board, bot, human);
            }

            return randomChoice(empty);
        }

        function scheduleBotMove() {
            if (State.botThinking) return;
            State.botThinking = true;
            els.cells.forEach(c => c.classList.add('disabled'));

            // Разная "скорость думания" для разных сложностей
            const delays = { easy: 400, medium: 500, hard: 600, legendary: 750 };
            const delay = delays[State.difficulty] || 500;

            setTimeout(() => {
                if (!State.gameActive) { State.botThinking = false; return; }

                // Подсветка "думающей" клетки — необязательный визуальный эффект
                const move = chooseBotMove();

                if (move === -1) {
                    State.botThinking = false;
                    els.cells.forEach(c => c.classList.remove('disabled'));
                    return;
                }

                placeMark(move, 'O');
                playBotSound();
                vibrate(20);
                State.botThinking = false;

                // Обновляем disabled в зависимости от состояния
                if (State.gameActive) {
                    // снимаем disabled у пустых, оставляем у занятых
                    els.cells.forEach((c, i) => {
                        if (State.board[i] !== '') c.classList.add('disabled');
                        else c.classList.remove('disabled');
                    });
                }

                afterMove();
            }, delay);
        }

        // ============ СБРОС ============
        function resetGame() {
            State.board = ['', '', '', '', '', '', '', '', ''];
            State.currentPlayer = 'X';
            State.gameActive = true;
            State.botThinking = false;

            els.cells.forEach(cell => {
                cell.textContent = '';
                cell.classList.remove('x', 'o', 'win-highlight', 'disabled', 'thinking');
                cell.style.animation = 'none';
                void cell.offsetWidth;
                cell.style.animation = '';
            });

            clearActiveBadges();
            els.playerXBadge.classList.add('active');

            if (State.mode === 'bot') {
                els.message.textContent = 'Ваш ход (✕)';
            } else {
                els.message.textContent = 'Ход Игрока 1 (✕)';
            }
        }

        // ============ ПЕРЕКЛЮЧЕНИЕ РЕЖИМА ============
        function setMode(mode) {
            State.mode = mode;
            els.modeTabs.forEach(t => t.classList.toggle('active', t.dataset.mode === mode));

            if (mode === 'bot') {
                els.difficultySelector.classList.add('active');
                els.playerXName.textContent = 'Вы';
                els.playerOName.textContent = 'Бот';
            } else {
                els.difficultySelector.classList.remove('active');
                els.playerXName.textContent = 'Игрок 1';
                els.playerOName.textContent = 'Игрок 2';
            }

            resetGame();
            vibrate(20);
        }

        // ============ ПЕРЕКЛЮЧЕНИЕ СЛОЖНОСТИ ============
        function setDifficulty(diff) {
            State.difficulty = diff;
            els.diffBtns.forEach(b => b.classList.toggle('active', b.dataset.diff === diff));

            const names = {
                easy: '😊 Лёгкий',
                medium: '😐 Средний',
                hard: '😈 Тяжёлый',
                legendary: '👑 Легендарный',
            };
            showToast(`Сложность: ${names[diff]}`);
            vibrate(15);

            // Перезапуск игры при смене сложности
            if (State.mode === 'bot') resetGame();
        }

        // ============ СКАЧИВАНИЕ ============
        function downloadGame() {
            els.toast.classList.remove('show');
            const html = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
            const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'tic-tac-toe-bot.html';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 2000);
            showToast('💾 Файл сохраняется...');
            vibrate(20);
        }

        // ============ ПОЛНЫЙ ЭКРАН ============
        function toggleFullscreen() {
            if (!document.fullscreenElement && !document.webkitFullscreenElement) {
                const el = document.documentElement;
                const req = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
                if (req) {
                    req.call(el).catch(() => showToast('Полный экран недоступен'));
                } else {
                    showToast('Полный экран недоступен');
                }
            } else {
                const exit = document.exitFullscreen || document.webkitExitFullscreen;
                if (exit) exit.call(document);
            }
        }

        // ============ УСТАНОВКА (PWA) ============
        let deferredPrompt = null;
        const installBtn = document.getElementById('installBtn');

        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredPrompt = e;
            installBtn.classList.remove('hidden');
        });

        installBtn.addEventListener('click', async () => {
            if (deferredPrompt) {
                deferredPrompt.prompt();
                const { outcome } = await deferredPrompt.userChoice;
                if (outcome === 'accepted') showToast('✅ Игра установлена!');
                deferredPrompt = null;
                installBtn.classList.add('hidden');
            } else {
                showToast('📲 Меню браузера → «Установить приложение»');
            }
        });

        // ============ ИНИЦИАЛИЗАЦИЯ ============
        function init() {
            els.boardEl.addEventListener('click', handleCellClick);
            els.resetBtn.addEventListener('click', () => { resetGame(); vibrate(20); });
            document.getElementById('downloadBtn').addEventListener('click', downloadGame);
            document.getElementById('fullscreenBtn').addEventListener('click', () => {
                toggleFullscreen();
                vibrate(15);
            });
            els.boardEl.addEventListener('contextmenu', (e) => e.preventDefault());

            // Звук
            const soundBtn = document.getElementById('soundBtn');
            soundBtn.addEventListener('click', () => {
                soundEnabled = !soundEnabled;
                soundBtn.textContent = soundEnabled ? '🔊' : '🔇';
                soundBtn.classList.toggle('muted', !soundEnabled);
                if (soundEnabled) playMoveSound();
                vibrate(15);
                showToast(soundEnabled ? 'Звук включён' : 'Звук выключен');
            });

            // Режимы
            els.modeTabs.forEach(tab => {
                tab.addEventListener('click', () => setMode(tab.dataset.mode));
            });

            // Сложность
            els.diffBtns.forEach(btn => {
                btn.addEventListener('click', () => setDifficulty(btn.dataset.diff));
            });

            resetGame();
        }

        init();
    })();
    </script>
</body>
</html>

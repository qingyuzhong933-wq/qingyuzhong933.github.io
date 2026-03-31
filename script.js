const BOARD_SIZE = 15;
let currentPlayer = 'black'; // 'black' or 'white'
let boardState = []; // 2D array to store board state
let gameActive = true;

const boardElement = document.getElementById('board');
const statusElement = document.getElementById('status');
const restartBtn = document.getElementById('restart-btn');

function initGame() {
    // 建立 15x15 的二維陣列
    boardState = Array.from({ length: BOARD_SIZE }, () => Array(BOARD_SIZE).fill(null));
    currentPlayer = 'black';
    gameActive = true;
    updateStatus();
    boardElement.dataset.turn = currentPlayer;
    createBoard();
}

function createBoard() {
    boardElement.innerHTML = '';
    for (let row = 0; row < BOARD_SIZE; row++) {
        for (let col = 0; col < BOARD_SIZE; col++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.dataset.row = row;
            cell.dataset.col = col;

            // 加入星位標記點 (標準五子棋盤五個天元與邊星點)
            if (
                (row === 3 && col === 3) ||
                (row === 3 && col === 11) ||
                (row === 7 && col === 7) ||
                (row === 11 && col === 3) ||
                (row === 11 && col === 11)
            ) {
                const marker = document.createElement('div');
                marker.classList.add('marker');
                cell.appendChild(marker);
            }

            // 加入 Hover 提示元素
            const hoverStone = document.createElement('div');
            hoverStone.classList.add('hover-stone');
            cell.appendChild(hoverStone);

            // 綁定點擊事件
            cell.addEventListener('click', () => handleCellClick(row, col));
            boardElement.appendChild(cell);
        }
    }
}

function handleCellClick(row, col) {
    // 若遊戲結束，或該位置已有棋子，則無效
    if (!gameActive || boardState[row][col]) return;

    // 落子
    boardState[row][col] = currentPlayer;
    
    // 更新 UI
    const cellIndex = row * BOARD_SIZE + col;
    const cell = boardElement.children[cellIndex];
    cell.classList.add('has-stone');
    
    const stone = document.createElement('div');
    stone.classList.add('stone', currentPlayer);
    cell.appendChild(stone);

    // 檢查勝負
    if (checkWin(row, col, currentPlayer)) {
        gameActive = false;
        const playerText = currentPlayer === 'black' ? '黑子' : '白子';
        statusElement.innerHTML = `遊戲結束！<span class="status-player win">🎉 ${playerText} 獲勝！</span>`;
        boardElement.dataset.turn = ''; // 移除 Hover 效果
        return;
    }

    // 換人
    currentPlayer = currentPlayer === 'black' ? 'white' : 'black';
    boardElement.dataset.turn = currentPlayer;
    updateStatus();
}

function updateStatus() {
    const playerText = currentPlayer === 'black' ? '黑子' : '白子';
    const playerClass = currentPlayer === 'black' ? 'black' : 'white';
    statusElement.innerHTML = `目前輪到：<span class="status-player ${playerClass}">${playerText}</span>`;
}

function checkWin(row, col, player) {
    // 檢查四個方向: [dx, dy] 分別為 橫、直、右斜、左斜
    const directions = [
        [0, 1],   // 橫向
        [1, 0],   // 直向
        [1, 1],   // 右下 -> 左上
        [1, -1]   // 左下 -> 右上
    ];

    for (let [dx, dy] of directions) {
        let count = 1; // 包含剛下的那顆棋子

        // 正向檢查
        let r = row + dx;
        let c = col + dy;
        while (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE && boardState[r][c] === player) {
            count++;
            r += dx;
            c += dy;
        }

        // 反向檢查
        r = row - dx;
        c = col - dy;
        while (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE && boardState[r][c] === player) {
            count++;
            r -= dx;
            c -= dy;
        }

        // 若連成 5 子或以上即為勝利
        if (count >= 5) {
            return true;
        }
    }

    return false;
}

// 綁定重新開始按鈕
restartBtn.addEventListener('click', initGame);

// 網頁載入後即初始化遊戲
initGame();

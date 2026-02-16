// Sudoku Game Class
class SudokuGame {
    constructor() {
        this.board = [];
        this.solution = [];
        this.initialBoard = [];
        this.selectedCell = null;
        this.mistakes = 0;
        this.maxMistakes = 3;
        this.difficulty = 'medium';
        this.timer = 0;
        this.timerInterval = null;
        this.hintsUsed = 0;
        
        this.init();
    }

    init() {
        this.renderBoard();
        this.attachEventListeners();
        this.startNewGame();
    }

    // Generate a complete valid Sudoku board
    generateCompleteBoard() {
        const board = Array(9).fill(null).map(() => Array(9).fill(0));
        this.fillBoard(board);
        return board;
    }

    // Fill board using backtracking
    fillBoard(board) {
        const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
        
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                if (board[row][col] === 0) {
                    // Shuffle numbers for randomness
                    this.shuffleArray(numbers);
                    
                    for (let num of numbers) {
                        if (this.isValid(board, row, col, num)) {
                            board[row][col] = num;
                            
                            if (this.fillBoard(board)) {
                                return true;
                            }
                            
                            board[row][col] = 0;
                        }
                    }
                    return false;
                }
            }
        }
        return true;
    }

    // Check if number placement is valid
    isValid(board, row, col, num) {
        // Check row
        for (let x = 0; x < 9; x++) {
            if (board[row][x] === num) return false;
        }

        // Check column
        for (let x = 0; x < 9; x++) {
            if (board[x][col] === num) return false;
        }

        // Check 3x3 box
        const startRow = row - (row % 3);
        const startCol = col - (col % 3);
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                if (board[i + startRow][j + startCol] === num) return false;
            }
        }

        return true;
    }

    // Shuffle array helper
    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    // Create puzzle by removing numbers
    createPuzzle(board, difficulty) {
        const puzzle = board.map(row => [...row]);
        
        // Difficulty settings: number of cells to remove
        const cellsToRemove = {
            easy: 40,
            medium: 50,
            hard: 60
        };

        const toRemove = cellsToRemove[difficulty] || 50;
        let removed = 0;

        while (removed < toRemove) {
            const row = Math.floor(Math.random() * 9);
            const col = Math.floor(Math.random() * 9);

            if (puzzle[row][col] !== 0) {
                puzzle[row][col] = 0;
                removed++;
            }
        }

        return puzzle;
    }

    // Start new game
    startNewGame(difficulty = this.difficulty) {
        this.difficulty = difficulty;
        this.mistakes = 0;
        this.hintsUsed = 0;
        this.timer = 0;
        
        // Generate solution
        this.solution = this.generateCompleteBoard();
        
        // Create puzzle
        this.board = this.createPuzzle(this.solution, difficulty);
        this.initialBoard = this.board.map(row => [...row]);
        
        // Update UI
        this.updateBoard();
        this.updateGameInfo();
        this.startTimer();
        
        // Clear selection
        this.selectedCell = null;
        
        // Hide victory modal
        document.getElementById('victory-modal').classList.remove('show');
    }

    // Render board HTML
    renderBoard() {
        const boardElement = document.getElementById('sudoku-board');
        boardElement.innerHTML = '';

        for (let i = 0; i < 81; i++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.dataset.index = i;
            boardElement.appendChild(cell);
        }
    }

    // Update board display
    updateBoard() {
        const cells = document.querySelectorAll('.cell');
        
        cells.forEach((cell, index) => {
            const row = Math.floor(index / 9);
            const col = index % 9;
            const value = this.board[row][col];
            
            cell.textContent = value === 0 ? '' : value;
            cell.classList.remove('fixed', 'user-input', 'error', 'hint', 'selected');
            
            if (this.initialBoard[row][col] !== 0) {
                cell.classList.add('fixed');
            } else if (value !== 0) {
                cell.classList.add('user-input');
            }
        });
    }

    // Update game info display
    updateGameInfo() {
        document.getElementById('current-difficulty').textContent = 
            this.difficulty.charAt(0).toUpperCase() + this.difficulty.slice(1);
        document.getElementById('mistakes').textContent = `${this.mistakes}/${this.maxMistakes}`;
    }

    // Start timer
    startTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
        }
        
        this.timerInterval = setInterval(() => {
            this.timer++;
            const minutes = Math.floor(this.timer / 60).toString().padStart(2, '0');
            const seconds = (this.timer % 60).toString().padStart(2, '0');
            document.getElementById('timer').textContent = `${minutes}:${seconds}`;
        }, 1000);
    }

    // Stop timer
    stopTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    }

    // Handle cell click
    handleCellClick(index) {
        const row = Math.floor(index / 9);
        const col = index % 9;
        
        // Don't select fixed cells
        if (this.initialBoard[row][col] !== 0) {
            return;
        }
        
        // Update selection
        const cells = document.querySelectorAll('.cell');
        cells.forEach(cell => cell.classList.remove('selected'));
        
        this.selectedCell = { row, col, index };
        cells[index].classList.add('selected');
    }

    // Place number in selected cell
    placeNumber(num) {
        if (!this.selectedCell) return;
        
        const { row, col, index } = this.selectedCell;
        
        // Don't modify fixed cells
        if (this.initialBoard[row][col] !== 0) return;
        
        // Erase if 0
        if (num === 0) {
            this.board[row][col] = 0;
            this.updateBoard();
            return;
        }
        
        // Place number
        this.board[row][col] = num;
        
        // Check if correct
        const cells = document.querySelectorAll('.cell');
        if (this.solution[row][col] !== num) {
            this.mistakes++;
            cells[index].classList.add('error');
            
            setTimeout(() => {
                cells[index].classList.remove('error');
                this.board[row][col] = 0;
                this.updateBoard();
            }, 500);
            
            this.updateGameInfo();
            
            if (this.mistakes >= this.maxMistakes) {
                this.stopTimer();
                setTimeout(() => {
                    alert('Game Over! Too many mistakes. Starting a new game...');
                    this.startNewGame();
                }, 600);
            }
        } else {
            this.updateBoard();
            this.checkWin();
        }
    }

    // Check if puzzle is solved
    checkWin() {
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                if (this.board[row][col] !== this.solution[row][col]) {
                    return false;
                }
            }
        }
        
        // Victory!
        this.stopTimer();
        const cells = document.querySelectorAll('.cell');
        cells.forEach(cell => cell.classList.add('completed'));
        
        const minutes = Math.floor(this.timer / 60).toString().padStart(2, '0');
        const seconds = (this.timer % 60).toString().padStart(2, '0');
        document.getElementById('final-time').textContent = `${minutes}:${seconds}`;
        
        setTimeout(() => {
            document.getElementById('victory-modal').classList.add('show');
        }, 500);
        
        return true;
    }

    // Provide a hint
    giveHint() {
        const emptyCells = [];
        
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                if (this.board[row][col] === 0 && this.initialBoard[row][col] === 0) {
                    emptyCells.push({ row, col });
                }
            }
        }
        
        if (emptyCells.length === 0) return;
        
        // Select random empty cell
        const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        const { row, col } = randomCell;
        
        // Place correct number
        this.board[row][col] = this.solution[row][col];
        this.hintsUsed++;
        
        // Update display
        this.updateBoard();
        
        // Highlight hint cell
        const index = row * 9 + col;
        const cells = document.querySelectorAll('.cell');
        cells[index].classList.add('hint');
        
        setTimeout(() => {
            cells[index].classList.remove('hint');
        }, 1000);
        
        this.checkWin();
    }

    // Check current board state
    checkBoard() {
        let hasErrors = false;
        const cells = document.querySelectorAll('.cell');
        
        cells.forEach((cell, index) => {
            const row = Math.floor(index / 9);
            const col = index % 9;
            const value = this.board[row][col];
            
            cell.classList.remove('error');
            
            if (value !== 0 && value !== this.solution[row][col]) {
                cell.classList.add('error');
                hasErrors = true;
            }
        });
        
        if (hasErrors) {
            alert('There are errors in your solution. Red cells show incorrect values.');
        } else if (this.checkWin()) {
            // Already handled in checkWin
        } else {
            alert('Looking good so far! Keep going!');
        }
    }

    // Solve the puzzle
    solvePuzzle() {
        if (confirm('Are you sure you want to see the solution? This will end the current game.')) {
            this.board = this.solution.map(row => [...row]);
            this.updateBoard();
            this.stopTimer();
            
            const cells = document.querySelectorAll('.cell');
            cells.forEach(cell => cell.classList.add('completed'));
        }
    }

    // Prepare print version
    preparePrint() {
        // Hide multi-puzzle container
        document.getElementById('print-multi-container').style.display = 'none';
        document.getElementById('print-container').style.display = 'block';
        
        const printBoard = document.getElementById('print-board');
        printBoard.innerHTML = '';
        
        for (let i = 0; i < 81; i++) {
            const row = Math.floor(i / 9);
            const col = i % 9;
            const cell = document.createElement('div');
            cell.classList.add('cell');
            
            const value = this.initialBoard[row][col];
            cell.textContent = value === 0 ? '' : value;
            
            printBoard.appendChild(cell);
        }
        
        document.getElementById('print-difficulty').textContent = 
            this.difficulty.charAt(0).toUpperCase() + this.difficulty.slice(1);
        document.getElementById('print-date').textContent = new Date().toLocaleDateString();
        
        window.print();
    }

    // Prepare print version with 6 puzzles
    prepareMultiPrint() {
        // Hide single puzzle container
        document.getElementById('print-container').style.display = 'none';
        document.getElementById('print-multi-container').style.display = 'block';
        
        const printMultiGrid = document.getElementById('print-multi-grid');
        printMultiGrid.innerHTML = '';
        
        // Generate 6 different puzzles
        for (let puzzleNum = 1; puzzleNum <= 6; puzzleNum++) {
            // Generate a new puzzle
            const solution = this.generateCompleteBoard();
            const puzzle = this.createPuzzle(solution, this.difficulty);
            
            // Create puzzle container
            const puzzleItem = document.createElement('div');
            puzzleItem.classList.add('print-puzzle-item');
            
            // Add puzzle label
            const label = document.createElement('div');
            label.classList.add('print-puzzle-label');
            label.textContent = `Puzzle ${puzzleNum}`;
            puzzleItem.appendChild(label);
            
            // Create mini board
            const miniBoard = document.createElement('div');
            miniBoard.classList.add('print-mini-board');
            
            for (let i = 0; i < 81; i++) {
                const row = Math.floor(i / 9);
                const col = i % 9;
                const cell = document.createElement('div');
                cell.classList.add('cell');
                
                const value = puzzle[row][col];
                cell.textContent = value === 0 ? '' : value;
                
                miniBoard.appendChild(cell);
            }
            
            puzzleItem.appendChild(miniBoard);
            printMultiGrid.appendChild(puzzleItem);
        }
        
        document.getElementById('print-multi-difficulty').textContent = 
            this.difficulty.charAt(0).toUpperCase() + this.difficulty.slice(1);
        document.getElementById('print-multi-date').textContent = new Date().toLocaleDateString();
        
        window.print();
        
        // Reset display after print
        setTimeout(() => {
            document.getElementById('print-container').style.display = 'block';
            document.getElementById('print-multi-container').style.display = 'none';
        }, 100);
    }

    // Attach event listeners
    attachEventListeners() {
        // Cell clicks
        document.getElementById('sudoku-board').addEventListener('click', (e) => {
            if (e.target.classList.contains('cell')) {
                const index = parseInt(e.target.dataset.index);
                this.handleCellClick(index);
            }
        });

        // Number pad
        document.querySelectorAll('.num-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const num = parseInt(btn.dataset.num);
                this.placeNumber(num);
            });
        });

        // Keyboard input
        document.addEventListener('keydown', (e) => {
            if (e.key >= '1' && e.key <= '9') {
                this.placeNumber(parseInt(e.key));
            } else if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') {
                this.placeNumber(0);
            }
        });

        // Difficulty buttons
        document.querySelectorAll('.difficulty-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.difficulty-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const difficulty = btn.dataset.difficulty;
                this.startNewGame(difficulty);
            });
        });

        // Control buttons
        document.getElementById('new-game-btn').addEventListener('click', () => {
            this.startNewGame();
        });

        document.getElementById('hint-btn').addEventListener('click', () => {
            this.giveHint();
        });

        document.getElementById('check-btn').addEventListener('click', () => {
            this.checkBoard();
        });

        document.getElementById('solve-btn').addEventListener('click', () => {
            this.solvePuzzle();
        });

        document.getElementById('print-btn').addEventListener('click', () => {
            this.preparePrint();
        });

        document.getElementById('print-multi-btn').addEventListener('click', () => {
            this.prepareMultiPrint();
        });

        document.getElementById('play-again-btn').addEventListener('click', () => {
            this.startNewGame();
        });
    }
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SudokuGame();
});

// Snake Game Implementation
class SnakeGame {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.scoreElement = document.getElementById('score');
        this.highScoreElement = document.getElementById('high-score');
        this.overlay = document.getElementById('gameOverlay');
        this.overlayTitle = document.getElementById('overlayTitle');
        this.overlayText = document.getElementById('overlayText');
        this.startButton = document.getElementById('startButton');

        // Game settings
        this.gridSize = 20;
        this.tileCount = this.canvas.width / this.gridSize;

        // Game state
        this.snake = [{ x: 10, y: 10 }];
        this.food = this.generateFood();
        this.dx = 0;
        this.dy = 0;
        this.score = 0;
        this.highScore = this.getHighScore();
        this.gameRunning = false;
        this.gameLoop = null;

        this.init();
    }

    init() {
        this.updateHighScoreDisplay();
        this.setupEventListeners();
        this.showStartScreen();
    }

    setupEventListeners() {
        // Keyboard controls
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));

        // Start button
        this.startButton.addEventListener('click', () => this.startGame());

        // Mobile controls
        document.querySelectorAll('.control-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const direction = e.target.getAttribute('data-direction');
                this.handleMobileControl(direction);
            });
        });

        // Prevent scrolling with arrow keys
        window.addEventListener('keydown', (e) => {
            if(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
                e.preventDefault();
            }
        });
    }

    handleKeyPress(e) {
        if (!this.gameRunning && (e.key === ' ' || e.key === 'Enter')) {
            this.startGame();
            return;
        }

        if (!this.gameRunning) return;

        const key = e.key;

        // Prevent reverse direction
        if ((key === 'ArrowLeft' || key === 'a' || key === 'A') && this.dx === 0) {
            this.dx = -1;
            this.dy = 0;
        } else if ((key === 'ArrowUp' || key === 'w' || key === 'W') && this.dy === 0) {
            this.dx = 0;
            this.dy = -1;
        } else if ((key === 'ArrowRight' || key === 'd' || key === 'D') && this.dx === 0) {
            this.dx = 1;
            this.dy = 0;
        } else if ((key === 'ArrowDown' || key === 's' || key === 'S') && this.dy === 0) {
            this.dx = 0;
            this.dy = 1;
        }
    }

    handleMobileControl(direction) {
        if (!this.gameRunning) return;

        switch(direction) {
            case 'up':
                if (this.dy === 0) {
                    this.dx = 0;
                    this.dy = -1;
                }
                break;
            case 'down':
                if (this.dy === 0) {
                    this.dx = 0;
                    this.dy = 1;
                }
                break;
            case 'left':
                if (this.dx === 0) {
                    this.dx = -1;
                    this.dy = 0;
                }
                break;
            case 'right':
                if (this.dx === 0) {
                    this.dx = 1;
                    this.dy = 0;
                }
                break;
        }
    }

    startGame() {
        this.snake = [{ x: 10, y: 10 }];
        this.food = this.generateFood();
        this.dx = 0;
        this.dy = 0;
        this.score = 0;
        this.gameRunning = true;
        this.updateScore();
        this.hideOverlay();

        this.gameLoop = setInterval(() => this.update(), 150);
    }

    update() {
        this.moveSnake();

        if (this.checkCollision()) {
            this.gameOver();
            return;
        }

        this.checkFoodCollision();
        this.draw();
    }

    moveSnake() {
        const head = { x: this.snake[0].x + this.dx, y: this.snake[0].y + this.dy };
        this.snake.unshift(head);

        // Remove tail if no food was eaten
        if (head.x !== this.food.x || head.y !== this.food.y) {
            this.snake.pop();
        }
    }

    checkCollision() {
        const head = this.snake[0];

        // Wall collision
        if (head.x < 0 || head.x >= this.tileCount || head.y < 0 || head.y >= this.tileCount) {
            return true;
        }

        // Self collision
        for (let i = 1; i < this.snake.length; i++) {
            if (head.x === this.snake[i].x && head.y === this.snake[i].y) {
                return true;
            }
        }

        return false;
    }

    checkFoodCollision() {
        const head = this.snake[0];

        if (head.x === this.food.x && head.y === this.food.y) {
            this.score += 10;
            this.updateScore();
            this.food = this.generateFood();
        }
    }

    generateFood() {
        let food;
        do {
            food = {
                x: Math.floor(Math.random() * this.tileCount),
                y: Math.floor(Math.random() * this.tileCount)
            };
        } while (this.isOnSnake(food));

        return food;
    }

    isOnSnake(position) {
        return this.snake.some(segment =>
            segment.x === position.x && segment.y === position.y
        );
    }

    draw() {
        // Clear canvas
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw snake
        this.ctx.fillStyle = '#4ecdc4';
        this.snake.forEach((segment, index) => {
            if (index === 0) {
                // Head - slightly different color
                this.ctx.fillStyle = '#44a08d';
            } else {
                this.ctx.fillStyle = '#4ecdc4';
            }

            this.ctx.fillRect(
                segment.x * this.gridSize + 2,
                segment.y * this.gridSize + 2,
                this.gridSize - 4,
                this.gridSize - 4
            );
        });

        // Draw food
        this.ctx.fillStyle = '#ff6b6b';
        this.ctx.beginPath();
        this.ctx.arc(
            this.food.x * this.gridSize + this.gridSize / 2,
            this.food.y * this.gridSize + this.gridSize / 2,
            this.gridSize / 2 - 2,
            0,
            2 * Math.PI
        );
        this.ctx.fill();
    }

    gameOver() {
        this.gameRunning = false;
        clearInterval(this.gameLoop);

        if (this.score > this.highScore) {
            this.highScore = this.score;
            this.saveHighScore();
            this.updateHighScoreDisplay();
            this.showGameOverScreen(true);
        } else {
            this.showGameOverScreen(false);
        }
    }

    showStartScreen() {
        this.overlayTitle.textContent = '🐍 Snake Game';
        this.overlayText.textContent = 'Press SPACE to start playing!';
        this.startButton.textContent = 'Start Game';
        this.overlay.classList.remove('hidden');
    }

    showGameOverScreen(newHighScore) {
        this.overlayTitle.textContent = 'Game Over!';
        if (newHighScore) {
            this.overlayText.textContent = `New High Score: ${this.score}! 🎉`;
        } else {
            this.overlayText.textContent = `Final Score: ${this.score}`;
        }
        this.startButton.textContent = 'Play Again';
        this.overlay.classList.remove('hidden');
    }

    hideOverlay() {
        this.overlay.classList.add('hidden');
    }

    updateScore() {
        this.scoreElement.textContent = this.score;
    }

    updateHighScoreDisplay() {
        this.highScoreElement.textContent = this.highScore;
    }

    getHighScore() {
        return parseInt(localStorage.getItem('snakeHighScore')) || 0;
    }

    saveHighScore() {
        localStorage.setItem('snakeHighScore', this.highScore.toString());
    }
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    new SnakeGame();
});

# 🐍 Lennox Snake Game

A modern, responsive Snake game built with Flask and JavaScript, ready for deployment on Heroku.

## Features

- **Classic Snake Gameplay**: Navigate the snake to eat food and grow longer
- **Modern UI**: Beautiful gradient background with glassmorphism design
- **Responsive Design**: Works on both desktop and mobile devices
- **Mobile Controls**: Touch-friendly buttons for mobile play
- **High Score Tracking**: Local storage keeps track of your best score
- **Keyboard Support**: Arrow keys or WASD for movement

## Technology Stack

- **Backend**: Python 3.13 with Flask
- **Frontend**: HTML5 Canvas, CSS3, Vanilla JavaScript
- **Deployment**: Heroku-ready with Procfile and requirements.txt
- **Web Server**: Gunicorn for production

## Local Development

### Prerequisites
- Python 3.13+
- pip

### Setup
1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd lennox-snake-game
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Run the application:
   ```bash
   python app.py
   ```

5. Open your browser and navigate to `http://localhost:5000`

## Heroku Deployment

This application is ready for Heroku deployment:

1. **Create a Heroku app**:
   ```bash
   heroku create your-snake-game-name
   ```

2. **Deploy**:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push heroku main
   ```

3. **Open your app**:
   ```bash
   heroku open
   ```

## Game Controls

### Desktop
- **Arrow Keys**: Move the snake
- **WASD**: Alternative movement keys
- **Space/Enter**: Start/restart game

### Mobile
- **Touch Controls**: Use the directional buttons on screen
- **Tap Start Button**: Begin playing

## Game Rules

1. Use controls to move the snake around the game board
2. Eat the red food to grow longer and increase your score
3. Avoid hitting the walls or the snake's own body
4. Try to beat your high score!

## Files Structure

```
lennox-snake-game/
├── app.py                 # Flask application
├── requirements.txt       # Python dependencies
├── pyproject.toml        # Modern Python project config
├── runtime.txt           # Python version for Heroku
├── Procfile              # Heroku process configuration
├── templates/
│   └── index.html        # Main game page
├── static/
│   ├── css/
│   │   └── style.css     # Game styling
│   └── js/
│       └── snake.js      # Game logic
└── README.md            # This file
```

## License

MIT License - feel free to use this code for your own projects!

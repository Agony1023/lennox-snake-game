from flask import Flask, render_template
import os

app = Flask(__name__)

@app.route('/')
def index():
    """Serve the main Snake game page"""
    return render_template('index.html')

@app.route('/health')
def health():
    """Health check endpoint for Heroku"""
    return {'status': 'healthy'}, 200

if __name__ == '__main__':
    # Get port from environment variable or default to 5000
    port = int(os.environ.get('PORT', 5000))
    # Run the app
    app.run(host='0.0.0.0', port=port, debug=False)

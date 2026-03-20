from flask import Flask
from flask_cors import CORS
from app.api.routes.demand import demand_bp
from app.api.routes.scoring import scoring_bp
from app.api.routes.anomaly import anomaly_bp
from app.config import Config

app = Flask(__name__)
CORS(app)

app.register_blueprint(demand_bp, url_prefix='/api/v1/demand')
app.register_blueprint(scoring_bp, url_prefix='/api/v1/scoring')
app.register_blueprint(anomaly_bp, url_prefix='/api/v1/anomaly')

@app.get('/health')
def health():
    return {'status': 'ok', 'service': 'stocksync-ml-engine'}

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=Config.PORT, debug=Config.DEBUG)

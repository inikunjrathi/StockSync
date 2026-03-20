import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    PORT = int(os.getenv('ML_PORT', 8001))
    DEBUG = os.getenv('NODE_ENV') != 'production'
    API_KEY = os.getenv('ML_ENGINE_API_KEY', 'dev_key')
    MODEL_PATH = os.path.join(os.path.dirname(__file__), 'models', 'trained')

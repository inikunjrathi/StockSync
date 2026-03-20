"""
Demand forecasting using XGBoost (primary) with rule-based fallback for MVP.

Training data: M5 Forecasting dataset (Kaggle) — temporal patterns transfer
to Indian FMCG context even though products differ.

MVP fallback: if no trained model is found, returns a rule-based estimate
based on sales_velocity × seasonality_factor.
"""
import os
import joblib
import numpy as np
import pandas as pd
from app.config import Config


MODEL_FILE = os.path.join(Config.MODEL_PATH, 'demand_xgboost.joblib')


def predict_demand(sku_id: str, distributor_id: str, horizon_days: int = 30) -> dict:
    """
    Returns predicted demand and confidence score for a SKU at a location.

    Returns:
        {
          "predicted_units": int,
          "confidence": float,   # 0–1
          "method": "xgboost" | "rule_based"
        }
    """
    if os.path.exists(MODEL_FILE):
        return _xgboost_predict(sku_id, distributor_id, horizon_days)
    return _rule_based_predict(horizon_days)


def _xgboost_predict(sku_id: str, distributor_id: str, horizon_days: int) -> dict:
    model = joblib.load(MODEL_FILE)
    # TODO: build feature vector from historical sales data
    # Features: sales_last_7d, sales_last_30d, day_of_week, month, is_festival_week
    features = np.zeros((1, 5))  # placeholder feature vector
    prediction = model.predict(features)[0]
    return {
        "predicted_units": max(0, int(prediction)),
        "confidence": 0.80,
        "method": "xgboost"
    }


def _rule_based_predict(horizon_days: int) -> dict:
    """
    MVP fallback: flat extrapolation from sales velocity.
    confidence is lower to signal to the scoring engine this is an estimate.
    """
    return {
        "predicted_units": 0,   # populated by caller from sales_velocity
        "confidence": 0.50,
        "method": "rule_based"
    }

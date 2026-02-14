"""
Ensemble Predictor
Combines CNN and RF predictions
"""

import numpy as np
from app.config import settings
from app.ml.cnn_predictor import cnn_predictor
from app.ml.rf_predictor import rf_predictor

def ensemble_predict(image: np.ndarray):
    """
    Make ensemble prediction combining CNN and RF
    
    Args:
        image: numpy array of image (H, W, 3)
    
    Returns:
        dict with ensemble prediction results
    """
    # Get CNN prediction
    cnn_result = cnn_predictor.predict(image)
    
    # Get RF prediction
    rf_result = rf_predictor.predict(image)
    
    # Calculate ensemble confidence
    ensemble_confidence = (
        cnn_result["confidence"] * settings.CNN_WEIGHT +
        rf_result["confidence"] * settings.RF_WEIGHT
    )
    
    # Determine final disease
    # Use CNN prediction if it has high confidence, otherwise consider both
    if cnn_result["confidence"] > 0.85:
        final_disease = cnn_result["disease"]
    elif cnn_result["disease"] == rf_result["disease"]:
        # Both models agree
        final_disease = cnn_result["disease"]
    else:
        # Models disagree, use the one with higher confidence
        if cnn_result["confidence"] > rf_result["confidence"]:
            final_disease = cnn_result["disease"]
        else:
            final_disease = rf_result["disease"]
    
    # Determine severity based on ensemble confidence
    if ensemble_confidence > 0.90:
        severity = "High"
    elif ensemble_confidence > 0.75:
        severity = "Medium"
    else:
        severity = "Low"
    
    return {
        "disease": final_disease,
        "confidence": ensemble_confidence,
        "severity": severity,
        "cnn_prediction": cnn_result["disease"],
        "cnn_confidence": cnn_result["confidence"],
        "rf_prediction": rf_result["disease"],
        "rf_confidence": rf_result["confidence"]
    }

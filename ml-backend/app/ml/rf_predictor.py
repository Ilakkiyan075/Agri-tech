"""
Random Forest Model Predictor
Loads trained RF model and makes predictions
"""

import numpy as np
import joblib
import json
from pathlib import Path
from app.config import settings
from app.ml.preprocessing import extract_features_for_rf

class RFPredictor:
    def __init__(self):
        self.model = None
        self.label_encoder = None
        self.class_mapping = None
        self.load_model()
    
    def load_model(self):
        """Load trained Random Forest model"""
        model_path = Path(settings.MODEL_PATH) / settings.RF_MODEL_NAME
        label_encoder_path = Path(settings.MODEL_PATH) / settings.LABEL_ENCODER_NAME
        class_mapping_path = Path(settings.MODEL_PATH) / "rf_class_mapping.json"
        
        try:
            # Load model
            self.model = joblib.load(str(model_path))
            print(f"✅ RF model loaded from {model_path}")
            
            # Load label encoder
            if label_encoder_path.exists():
                self.label_encoder = joblib.load(str(label_encoder_path))
                print(f"✅ Label encoder loaded")
            
            # Load class mapping
            if class_mapping_path.exists():
                with open(class_mapping_path, 'r') as f:
                    self.class_mapping = json.load(f)
            else:
                print("⚠️  Class mapping not found")
                
        except Exception as e:
            print(f"⚠️  Failed to load RF model: {e}")
            print("   Using mock predictions")
            self.model = None
    
    def predict(self, image: np.ndarray):
        """
        Make prediction on image
        
        Args:
            image: numpy array of image (H, W, 3)
        
        Returns:
            dict with disease name and confidence
        """
        if self.model is None:
            # Return mock prediction
            return {
                "disease": "Bacterial Leaf Blight",
                "confidence": 0.88,
                "probabilities": None
            }
        
        try:
            # Extract features
            features = extract_features_for_rf(image)
            
            # Predict
            prediction = self.model.predict(features)
            probabilities = self.model.predict_proba(features)
            
            # Get top prediction
            top_class_idx = prediction[0]
            top_confidence = float(np.max(probabilities[0]))
            
            # Get class name
            if self.class_mapping:
                disease_name = self.class_mapping.get(str(top_class_idx), f"Unknown_{top_class_idx}")
            elif self.label_encoder:
                disease_name = self.label_encoder.inverse_transform([top_class_idx])[0]
            else:
                disease_name = f"Class_{top_class_idx}"
            
            # Convert underscores to spaces
            disease_name = disease_name.replace('_', ' ')
            
            return {
                "disease": disease_name,
                "confidence": top_confidence,
                "probabilities": probabilities[0].tolist()
            }
            
        except Exception as e:
            print(f"❌ RF prediction error: {e}")
            return {
                "disease": "Error",
                "confidence": 0.0,
                "probabilities": None
            }

# Global instance
rf_predictor = RFPredictor()

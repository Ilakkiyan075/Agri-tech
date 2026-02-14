"""
CNN Model Predictor
Loads trained CNN model and makes predictions
"""

import numpy as np
import tensorflow as tf
from tensorflow import keras
import json
from pathlib import Path
from app.config import settings
from app.ml.preprocessing import preprocess_for_cnn

class CNNPredictor:
    def __init__(self):
        self.model = None
        self.class_indices = None
        self.class_names = None
        self.load_model()
    
    def load_model(self):
        """Load trained CNN model"""
        model_path = Path(settings.MODEL_PATH) / settings.CNN_MODEL_NAME
        class_indices_path = Path(settings.MODEL_PATH) / "class_indices.json"
        
        try:
            # Load model
            self.model = keras.models.load_model(str(model_path))
            print(f"✅ CNN model loaded from {model_path}")
            
            # Load class indices
            if class_indices_path.exists():
                with open(class_indices_path, 'r') as f:
                    self.class_indices = json.load(f)
                    # Reverse mapping: index -> class name
                    self.class_names = {v: k for k, v in self.class_indices.items()}
            else:
                print("⚠️  Class indices not found, using default")
                self.class_names = {i: f"Class_{i}" for i in range(10)}
                
        except Exception as e:
            print(f"⚠️  Failed to load CNN model: {e}")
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
                "confidence": 0.92,
                "probabilities": None
            }
        
        try:
            # Preprocess image
            image_processed = preprocess_for_cnn(image)
            
            # Predict
            predictions = self.model.predict(image_processed, verbose=0)
            
            # Get top prediction
            top_class_idx = np.argmax(predictions[0])
            top_confidence = float(predictions[0][top_class_idx])
            
            # Get class name
            disease_name = self.class_names.get(top_class_idx, f"Unknown_{top_class_idx}")
            
            # Convert underscores to spaces for display
            disease_name = disease_name.replace('_', ' ')
            
            return {
                "disease": disease_name,
                "confidence": top_confidence,
                "probabilities": predictions[0].tolist()
            }
            
        except Exception as e:
            print(f"❌ CNN prediction error: {e}")
            return {
                "disease": "Error",
                "confidence": 0.0,
                "probabilities": None
            }

# Global instance
cnn_predictor = CNNPredictor()

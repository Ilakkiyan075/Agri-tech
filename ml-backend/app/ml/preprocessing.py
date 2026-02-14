import cv2
import numpy as np
from PIL import Image
import base64
from io import BytesIO
from app.config import settings

def decode_base64_image(base64_string: str) -> np.ndarray:
    """
    Decode base64 string to numpy array image
    """
    # Remove data URL prefix if present
    if ',' in base64_string:
        base64_string = base64_string.split(',')[1]
    
    # Decode base64
    image_data = base64.b64decode(base64_string)
    image = Image.open(BytesIO(image_data))
    
    # Convert to RGB if needed
    if image.mode != 'RGB':
        image = image.convert('RGB')
    
    # Convert to numpy array
    image_array = np.array(image)
    
    return image_array

def preprocess_for_cnn(image: np.ndarray) -> np.ndarray:
    """
    Preprocess image for CNN model
    - Resize to 224x224
    - Normalize pixel values
    """
    # Resize
    image_resized = cv2.resize(image, settings.IMAGE_SIZE)
    
    # Normalize to [0, 1]
    image_normalized = image_resized.astype(np.float32) / 255.0
    
    # Add batch dimension
    image_batch = np.expand_dims(image_normalized, axis=0)
    
    return image_batch

def extract_color_features(image: np.ndarray) -> np.ndarray:
    """
    Extract color histogram features for Random Forest
    """
    features = []
    
    # RGB histograms
    for i in range(3):
        hist = cv2.calcHist([image], [i], None, [16], [0, 256])
        hist = hist.flatten() / hist.sum()  # Normalize
        features.extend(hist)
    
    # Convert to HSV and extract histograms
    hsv = cv2.cvtColor(image, cv2.COLOR_RGB2HSV)
    for i in range(3):
        hist = cv2.calcHist([hsv], [i], None, [16], [0, 256])
        hist = hist.flatten() / hist.sum()
        features.extend(hist)
    
    return np.array(features)

def extract_texture_features(image: np.ndarray) -> np.ndarray:
    """
    Extract texture features using GLCM
    """
    # Convert to grayscale
    gray = cv2.cvtColor(image, cv2.COLOR_RGB2GRAY)
    
    # Simple texture features
    features = []
    features.append(np.mean(gray))
    features.append(np.std(gray))
    features.append(np.var(gray))
    features.append(np.max(gray) - np.min(gray))
    
    return np.array(features)

def extract_features_for_rf(image: np.ndarray) -> np.ndarray:
    """
    Extract all features for Random Forest model
    """
    # Resize to standard size
    image_resized = cv2.resize(image, (256, 256))
    
    # Extract features
    color_features = extract_color_features(image_resized)
    texture_features = extract_texture_features(image_resized)
    
    # Combine all features
    all_features = np.concatenate([color_features, texture_features])
    
    return all_features.reshape(1, -1)  # Reshape for sklearn

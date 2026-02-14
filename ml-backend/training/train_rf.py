"""
Random Forest Model Training Script for Rice Disease Detection

Extracts features from images and trains RF classifier
Target: >85% accuracy on validation set
"""

import numpy as np
import cv2
from pathlib import Path
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import classification_report, confusion_matrix, accuracy_score
import joblib
import json
from tqdm import tqdm

# Configuration
DATA_DIR = "training/data/processed"
MODEL_SAVE_PATH = "app/models/rf_rice.pkl"
LABEL_ENCODER_PATH = "app/models/label_encoder.pkl"
IMAGE_SIZE = (256, 256)

def extract_color_features(image):
    """Extract color histogram features"""
    features = []
    
    # RGB histograms
    for i in range(3):
        hist = cv2.calcHist([image], [i], None, [16], [0, 256])
        hist = hist.flatten() / hist.sum()
        features.extend(hist)
    
    # HSV histograms
    hsv = cv2.cvtColor(image, cv2.COLOR_BGR2HSV)
    for i in range(3):
        hist = cv2.calcHist([hsv], [i], None, [16], [0, 256])
        hist = hist.flatten() / hist.sum()
        features.extend(hist)
    
    return features

def extract_texture_features(image):
    """Extract texture features"""
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    
    features = []
    features.append(np.mean(gray))
    features.append(np.std(gray))
    features.append(np.var(gray))
    features.append(np.max(gray) - np.min(gray))
    features.append(np.median(gray))
    
    return features

def extract_shape_features(image):
    """Extract simple shape features"""
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    
    # Apply threshold
    _, thresh = cv2.threshold(gray, 127, 255, cv2.THRESH_BINARY)
    
    # Find contours
    contours, _ = cv2.findContours(thresh, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    
    if len(contours) > 0:
        largest_contour = max(contours, key=cv2.contourArea)
        area = cv2.contourArea(largest_contour)
        perimeter = cv2.arcLength(largest_contour, True)
        
        if perimeter > 0:
            circularity = 4 * np.pi * area / (perimeter ** 2)
        else:
            circularity = 0
    else:
        area = 0
        perimeter = 0
        circularity = 0
    
    return [area, perimeter, circularity]

def extract_all_features(image_path):
    """Extract all features from an image"""
    # Read image
    image = cv2.imread(str(image_path))
    if image is None:
        return None
    
    # Resize
    image = cv2.resize(image, IMAGE_SIZE)
    
    # Extract features
    color_features = extract_color_features(image)
    texture_features = extract_texture_features(image)
    shape_features = extract_shape_features(image)
    
    # Combine all features
    all_features = color_features + texture_features + shape_features
    
    return np.array(all_features)

def load_dataset(data_dir, split='train'):
    """Load dataset and extract features"""
    print(f"📂 Loading {split} dataset...")
    
    split_dir = Path(data_dir) / split
    
    X = []
    y = []
    
    # Get all disease folders
    disease_folders = [d for d in split_dir.iterdir() if d.is_dir()]
    
    for disease_folder in disease_folders:
        disease_name = disease_folder.name
        print(f"  Processing {disease_name}...")
        
        # Get all images
        image_files = list(disease_folder.glob("*.jpg")) + list(disease_folder.glob("*.png"))
        
        for img_path in tqdm(image_files, desc=f"  {disease_name}"):
            features = extract_all_features(img_path)
            if features is not None:
                X.append(features)
                y.append(disease_name)
    
    return np.array(X), np.array(y)

def train_random_forest(X_train, y_train):
    """Train Random Forest classifier"""
    print("\n🌲 Training Random Forest...")
    
    # Create and train model
    rf_model = RandomForestClassifier(
        n_estimators=200,
        max_depth=20,
        min_samples_split=5,
        min_samples_leaf=2,
        random_state=42,
        n_jobs=-1,
        verbose=1
    )
    
    rf_model.fit(X_train, y_train)
    
    print("✅ Training complete!")
    
    return rf_model

def evaluate_model(model, X_test, y_test, label_encoder):
    """Evaluate model performance"""
    print("\n📈 Evaluating model...")
    
    # Predictions
    y_pred = model.predict(X_test)
    
    # Accuracy
    accuracy = accuracy_score(y_test, y_pred)
    print(f"\n✅ Test Accuracy: {accuracy:.4f}")
    
    # Classification report
    print("\n📊 Classification Report:")
    print(classification_report(y_test, y_pred))
    
    # Feature importance
    print("\n🔍 Top 10 Most Important Features:")
    feature_importance = model.feature_importances_
    top_indices = np.argsort(feature_importance)[-10:][::-1]
    for i, idx in enumerate(top_indices, 1):
        print(f"  {i}. Feature {idx}: {feature_importance[idx]:.4f}")
    
    return accuracy

def main():
    """Main training pipeline"""
    print("🌾 Rice Disease Random Forest Training")
    print("=" * 50)
    
    # Create model save directory
    Path("app/models").mkdir(parents=True, exist_ok=True)
    
    # Load training data
    X_train, y_train = load_dataset(DATA_DIR, 'train')
    print(f"✅ Training samples: {len(X_train)}")
    print(f"✅ Feature dimension: {X_train.shape[1]}")
    
    # Load validation data
    X_val, y_val = load_dataset(DATA_DIR, 'val')
    print(f"✅ Validation samples: {len(X_val)}")
    
    # Encode labels
    label_encoder = LabelEncoder()
    y_train_encoded = label_encoder.fit_transform(y_train)
    y_val_encoded = label_encoder.transform(y_val)
    
    print(f"✅ Classes: {list(label_encoder.classes_)}")
    
    # Train model
    rf_model = train_random_forest(X_train, y_train_encoded)
    
    # Evaluate
    evaluate_model(rf_model, X_val, y_val_encoded, label_encoder)
    
    # Save model
    joblib.dump(rf_model, MODEL_SAVE_PATH)
    print(f"\n✅ Model saved to: {MODEL_SAVE_PATH}")
    
    # Save label encoder
    joblib.dump(label_encoder, LABEL_ENCODER_PATH)
    print(f"✅ Label encoder saved to: {LABEL_ENCODER_PATH}")
    
    # Save class mapping
    class_mapping = {i: label for i, label in enumerate(label_encoder.classes_)}
    with open("app/models/rf_class_mapping.json", 'w') as f:
        json.dump(class_mapping, f, indent=2)
    
    print("\n✅ Training complete!")

if __name__ == "__main__":
    # Set random seed
    np.random.seed(42)
    
    main()

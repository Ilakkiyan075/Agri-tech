"""
Dataset Preparation Script for Rice Disease Detection

This script:
1. Downloads rice disease dataset from Kaggle
2. Organizes images into train/val/test splits
3. Applies data augmentation
4. Saves processed dataset
"""

import os
import shutil
import random
from pathlib import Path
import numpy as np
from PIL import Image
import cv2

# Dataset configuration
DATASET_DIR = "training/data/raw"
PROCESSED_DIR = "training/data/processed"
TRAIN_RATIO = 0.7
VAL_RATIO = 0.15
TEST_RATIO = 0.15

# Rice disease classes
DISEASE_CLASSES = [
    "Bacterial_Leaf_Blight",
    "Brown_Spot",
    "Blast_Disease",
    "Healthy_Rice",
    "Tungro",
    "Sheath_Blight",
    "Leaf_Smut",
    "False_Smut",
    "Nutrient_Deficiency",
    "Pest_Damage"
]

def create_directory_structure():
    """Create directory structure for processed data"""
    for split in ['train', 'val', 'test']:
        for disease in DISEASE_CLASSES:
            path = Path(PROCESSED_DIR) / split / disease
            path.mkdir(parents=True, exist_ok=True)
    print("✅ Directory structure created")

def augment_image(image, save_path, num_augmentations=2):
    """Apply data augmentation to increase dataset size"""
    augmented_images = []
    
    # Original
    augmented_images.append(image)
    
    # Horizontal flip
    if num_augmentations >= 1:
        flipped = cv2.flip(image, 1)
        augmented_images.append(flipped)
    
    # Rotation
    if num_augmentations >= 2:
        rows, cols = image.shape[:2]
        M = cv2.getRotationMatrix2D((cols/2, rows/2), 15, 1)
        rotated = cv2.warpAffine(image, M, (cols, rows))
        augmented_images.append(rotated)
    
    # Brightness adjustment
    if num_augmentations >= 3:
        bright = cv2.convertScaleAbs(image, alpha=1.2, beta=30)
        augmented_images.append(bright)
    
    return augmented_images

def split_dataset():
    """Split dataset into train/val/test"""
    print("📂 Splitting dataset...")
    
    for disease in DISEASE_CLASSES:
        disease_path = Path(DATASET_DIR) / disease
        
        if not disease_path.exists():
            print(f"⚠️  Warning: {disease} folder not found, skipping...")
            continue
        
        # Get all images
        images = list(disease_path.glob("*.jpg")) + list(disease_path.glob("*.png"))
        random.shuffle(images)
        
        total = len(images)
        train_count = int(total * TRAIN_RATIO)
        val_count = int(total * VAL_RATIO)
        
        # Split
        train_images = images[:train_count]
        val_images = images[train_count:train_count + val_count]
        test_images = images[train_count + val_count:]
        
        # Copy to respective folders
        for img_path in train_images:
            dest = Path(PROCESSED_DIR) / 'train' / disease / img_path.name
            shutil.copy(img_path, dest)
        
        for img_path in val_images:
            dest = Path(PROCESSED_DIR) / 'val' / disease / img_path.name
            shutil.copy(img_path, dest)
        
        for img_path in test_images:
            dest = Path(PROCESSED_DIR) / 'test' / disease / img_path.name
            shutil.copy(img_path, dest)
        
        print(f"✅ {disease}: {len(train_images)} train, {len(val_images)} val, {len(test_images)} test")

def main():
    """Main execution"""
    print("🌾 Rice Disease Dataset Preparation")
    print("=" * 50)
    
    # Create structure
    create_directory_structure()
    
    # Split dataset
    split_dataset()
    
    print("\n✅ Dataset preparation complete!")
    print(f"📁 Processed data saved to: {PROCESSED_DIR}")
    print("\nNext steps:")
    print("1. Run train_cnn.py to train CNN model")
    print("2. Run train_rf.py to train Random Forest model")

if __name__ == "__main__":
    # Set random seed for reproducibility
    random.seed(42)
    np.random.seed(42)
    
    main()

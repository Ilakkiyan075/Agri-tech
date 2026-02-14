"""
CNN Model Training Script for Rice Disease Detection

Uses MobileNetV2 with transfer learning
Target: >92% accuracy on validation set
"""

import os
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '2'  # Suppress TF warnings

import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers
from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras.callbacks import ModelCheckpoint, EarlyStopping, ReduceLROnPlateau
import matplotlib.pyplot as plt
from pathlib import Path

# Configuration
DATA_DIR = "training/data/processed"
MODEL_SAVE_PATH = "app/models/cnn_rice.h5"
IMAGE_SIZE = (224, 224)
BATCH_SIZE = 32
EPOCHS = 50
LEARNING_RATE = 0.001

# Disease classes
NUM_CLASSES = 10

def create_model():
    """Create CNN model using MobileNetV2 transfer learning"""
    print("🏗️  Building CNN model...")
    
    # Load pre-trained MobileNetV2
    base_model = MobileNetV2(
        input_shape=(*IMAGE_SIZE, 3),
        include_top=False,
        weights='imagenet'
    )
    
    # Freeze base model layers
    base_model.trainable = False
    
    # Build model
    model = keras.Sequential([
        base_model,
        layers.GlobalAveragePooling2D(),
        layers.Dense(256, activation='relu'),
        layers.Dropout(0.5),
        layers.Dense(128, activation='relu'),
        layers.Dropout(0.3),
        layers.Dense(NUM_CLASSES, activation='softmax')
    ])
    
    # Compile
    model.compile(
        optimizer=keras.optimizers.Adam(learning_rate=LEARNING_RATE),
        loss='categorical_crossentropy',
        metrics=['accuracy', keras.metrics.TopKCategoricalAccuracy(k=3, name='top_3_accuracy')]
    )
    
    print("✅ Model created")
    model.summary()
    
    return model, base_model

def create_data_generators():
    """Create data generators with augmentation"""
    print("📊 Creating data generators...")
    
    # Training data augmentation
    train_datagen = ImageDataGenerator(
        rescale=1./255,
        rotation_range=20,
        width_shift_range=0.2,
        height_shift_range=0.2,
        shear_range=0.2,
        zoom_range=0.2,
        horizontal_flip=True,
        fill_mode='nearest'
    )
    
    # Validation data (no augmentation)
    val_datagen = ImageDataGenerator(rescale=1./255)
    
    # Load data
    train_generator = train_datagen.flow_from_directory(
        Path(DATA_DIR) / 'train',
        target_size=IMAGE_SIZE,
        batch_size=BATCH_SIZE,
        class_mode='categorical',
        shuffle=True
    )
    
    val_generator = val_datagen.flow_from_directory(
        Path(DATA_DIR) / 'val',
        target_size=IMAGE_SIZE,
        batch_size=BATCH_SIZE,
        class_mode='categorical',
        shuffle=False
    )
    
    print(f"✅ Training samples: {train_generator.samples}")
    print(f"✅ Validation samples: {val_generator.samples}")
    print(f"✅ Classes: {list(train_generator.class_indices.keys())}")
    
    return train_generator, val_generator

def train_model(model, train_gen, val_gen):
    """Train the model"""
    print("\n🚀 Starting training...")
    
    # Callbacks
    callbacks = [
        ModelCheckpoint(
            MODEL_SAVE_PATH,
            monitor='val_accuracy',
            save_best_only=True,
            mode='max',
            verbose=1
        ),
        EarlyStopping(
            monitor='val_loss',
            patience=10,
            restore_best_weights=True,
            verbose=1
        ),
        ReduceLROnPlateau(
            monitor='val_loss',
            factor=0.5,
            patience=5,
            min_lr=1e-7,
            verbose=1
        )
    ]
    
    # Train
    history = model.fit(
        train_gen,
        validation_data=val_gen,
        epochs=EPOCHS,
        callbacks=callbacks,
        verbose=1
    )
    
    return history

def fine_tune_model(model, base_model, train_gen, val_gen):
    """Fine-tune the model by unfreezing some layers"""
    print("\n🔧 Fine-tuning model...")
    
    # Unfreeze the last 20 layers of base model
    base_model.trainable = True
    for layer in base_model.layers[:-20]:
        layer.trainable = False
    
    # Recompile with lower learning rate
    model.compile(
        optimizer=keras.optimizers.Adam(learning_rate=LEARNING_RATE/10),
        loss='categorical_crossentropy',
        metrics=['accuracy', keras.metrics.TopKCategoricalAccuracy(k=3, name='top_3_accuracy')]
    )
    
    # Train for a few more epochs
    history_fine = model.fit(
        train_gen,
        validation_data=val_gen,
        epochs=20,
        callbacks=[
            ModelCheckpoint(
                MODEL_SAVE_PATH,
                monitor='val_accuracy',
                save_best_only=True,
                mode='max',
                verbose=1
            ),
            EarlyStopping(
                monitor='val_loss',
                patience=5,
                restore_best_weights=True
            )
        ],
        verbose=1
    )
    
    return history_fine

def plot_training_history(history, save_path="training/cnn_training_history.png"):
    """Plot training history"""
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 4))
    
    # Accuracy
    ax1.plot(history.history['accuracy'], label='Train Accuracy')
    ax1.plot(history.history['val_accuracy'], label='Val Accuracy')
    ax1.set_title('Model Accuracy')
    ax1.set_xlabel('Epoch')
    ax1.set_ylabel('Accuracy')
    ax1.legend()
    ax1.grid(True)
    
    # Loss
    ax2.plot(history.history['loss'], label='Train Loss')
    ax2.plot(history.history['val_loss'], label='Val Loss')
    ax2.set_title('Model Loss')
    ax2.set_xlabel('Epoch')
    ax2.set_ylabel('Loss')
    ax2.legend()
    ax2.grid(True)
    
    plt.tight_layout()
    plt.savefig(save_path)
    print(f"📊 Training history saved to {save_path}")

def evaluate_model(model, val_gen):
    """Evaluate model on validation set"""
    print("\n📈 Evaluating model...")
    
    results = model.evaluate(val_gen, verbose=1)
    print(f"\n✅ Validation Loss: {results[0]:.4f}")
    print(f"✅ Validation Accuracy: {results[1]:.4f}")
    print(f"✅ Top-3 Accuracy: {results[2]:.4f}")
    
    return results

def main():
    """Main training pipeline"""
    print("🌾 Rice Disease CNN Training")
    print("=" * 50)
    
    # Create model save directory
    Path("app/models").mkdir(parents=True, exist_ok=True)
    
    # Create data generators
    train_gen, val_gen = create_data_generators()
    
    # Create model
    model, base_model = create_model()
    
    # Train model
    history = train_model(model, train_gen, val_gen)
    
    # Fine-tune
    history_fine = fine_tune_model(model, base_model, train_gen, val_gen)
    
    # Evaluate
    evaluate_model(model, val_gen)
    
    # Plot history
    plot_training_history(history)
    
    # Save class indices
    import json
    class_indices = train_gen.class_indices
    with open("app/models/class_indices.json", 'w') as f:
        json.dump(class_indices, f, indent=2)
    
    print(f"\n✅ Training complete!")
    print(f"📁 Model saved to: {MODEL_SAVE_PATH}")
    print(f"📁 Class indices saved to: app/models/class_indices.json")

if __name__ == "__main__":
    # Set random seeds
    tf.random.set_seed(42)
    
    main()

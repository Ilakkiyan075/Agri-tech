# Rice Disease Detection ML Backend

## Overview
This is the machine learning backend for GreenCare AI's rice disease detection system. It uses a hybrid approach combining CNN (Convolutional Neural Network) and Random Forest models for accurate disease classification.

## Features
- **CNN Model**: Deep learning image classification using MobileNetV2
- **Random Forest**: Feature-based classification using color and texture features
- **Ensemble Prediction**: Weighted combination of both models
- **OpenAI Fallback**: Falls back to OpenAI API for low-confidence predictions
- **10 Rice Diseases**: Supports detection of major rice diseases in India

## Setup

### Prerequisites
- Python 3.10+
- pip

### Installation

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### Environment Variables

Create a `.env` file:

```env
OPENAI_API_KEY=your_openai_key_here
MODEL_PATH=app/models
```

## Running Locally

```bash
# Development server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# Production server
uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4
```

API will be available at: `http://localhost:8000`

## API Endpoints

### POST /api/v1/predict
Predict disease from image

**Request:**
```json
{
  "image": "base64_encoded_image_string",
  "crop_hint": "rice"
}
```

**Response:**
```json
{
  "disease": "Bacterial Leaf Blight",
  "confidence": 0.92,
  "severity": "High",
  "crop_type": "Rice",
  "model_used": "cnn_ensemble",
  "model_details": {
    "cnn_prediction": "Bacterial Leaf Blight",
    "cnn_confidence": 0.94,
    "rf_prediction": "Bacterial Leaf Blight",
    "rf_confidence": 0.88
  },
  "symptoms": [...],
  "treatments": [...]
}
```

### GET /health
Health check endpoint

### GET /api/v1/diseases
List all supported diseases

## Model Training

### 1. Download Dataset
```bash
# Download rice disease dataset from Kaggle
# Place in training/data/
```

### 2. Train CNN
```bash
python training/train_cnn.py
```

### 3. Train Random Forest
```bash
python training/train_rf.py
```

## Deployment

### Railway
```bash
railway login
railway init
railway up
```

### Render
Connect your GitHub repo and deploy using `render.yaml`

### Docker
```bash
docker build -t rice-disease-ml .
docker run -p 8000:8000 rice-disease-ml
```

## Project Structure
```
ml-backend/
├── app/
│   ├── main.py              # FastAPI app
│   ├── config.py            # Configuration
│   ├── models/              # Trained models
│   ├── routers/             # API routes
│   ├── ml/                  # ML logic
│   └── utils/               # Utilities
├── training/                # Training scripts
├── requirements.txt
└── README.md
```

## TODO
- [ ] Train actual CNN model
- [ ] Train actual Random Forest model
- [ ] Implement model loading logic
- [ ] Add caching for predictions
- [ ] Add rate limiting
- [ ] Implement OpenAI fallback
- [ ] Add monitoring and logging

## License
MIT

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import logging

from app.ml.preprocessing import decode_base64_image, preprocess_for_cnn, extract_features_for_rf
from app.utils.disease_info import get_disease_info
from app.config import settings

router = APIRouter()
logger = logging.getLogger(__name__)

class PredictionRequest(BaseModel):
    image: str  # base64 encoded image
    crop_hint: str = "rice"

class PredictionResponse(BaseModel):
    disease: str
    confidence: float
    severity: str
    crop_type: str
    model_used: str
    model_details: dict
    symptoms: list
    description: str
    fertilizer_recommendations: list
    natural_treatments: list
    commercial_products: list

@router.post("/predict", response_model=PredictionResponse)
async def predict_disease(request: PredictionRequest):
    """
    Predict rice disease from image
    
    Flow:
    1. Preprocess image
    2. Run CNN prediction
    3. Run RF prediction
    4. Ensemble decision
    5. If confidence < threshold, fallback to OpenAI
    6. Return detailed diagnosis
    """
    try:
        # Decode image
        image = decode_base64_image(request.image)
        logger.info(f"Image decoded successfully, shape: {image.shape}")
        
        # Make ensemble prediction
        from app.ml.ensemble import ensemble_predict
        ensemble_result = ensemble_predict(image)
        
        final_disease = ensemble_result["disease"]
        ensemble_confidence = ensemble_result["confidence"]
        severity = ensemble_result["severity"]
        
        # Get disease information
        disease_info = get_disease_info(final_disease)
        
        if not disease_info:
            # Try without spaces (for database lookup)
            disease_key = final_disease.replace(' ', '_')
            disease_info = get_disease_info(disease_key)
        
        if not disease_info:
            logger.warning(f"Disease info not found for: {final_disease}")
            disease_info = {
                "symptoms": ["Unable to retrieve detailed information"],
                "description": f"Disease detected: {final_disease}. Please consult an agricultural expert for detailed treatment.",
                "fertilizer_recommendations": [],
                "natural_treatments": [],
                "commercial_products": []
            }
        
        # Build response
        response = PredictionResponse(
            disease=final_disease,
            confidence=round(ensemble_confidence, 2),
            severity=severity,
            crop_type="Rice",
            model_used="cnn_ensemble",
            model_details={
                "cnn_prediction": ensemble_result["cnn_prediction"],
                "cnn_confidence": round(ensemble_result["cnn_confidence"], 2),
                "rf_prediction": ensemble_result["rf_prediction"],
                "rf_confidence": round(ensemble_result["rf_confidence"], 2),
                "ensemble_confidence": round(ensemble_confidence, 2)
            },
            symptoms=disease_info.get("symptoms", []),
            description=disease_info.get("description", ""),
            fertilizer_recommendations=disease_info.get("fertilizer_recommendations", []),
            natural_treatments=disease_info.get("natural_treatments", []),
            commercial_products=disease_info.get("commercial_products", [])
        )
        
        logger.info(f"Prediction successful: {final_disease} with confidence {ensemble_confidence}")
        return response
        
    except Exception as e:
        logger.error(f"Prediction error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")

@router.get("/diseases")
async def list_diseases():
    """List all supported rice diseases"""
    from app.utils.disease_info import get_all_diseases
    return {"diseases": get_all_diseases()}

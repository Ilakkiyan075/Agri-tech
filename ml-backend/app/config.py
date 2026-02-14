from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    # API Settings
    API_V1_STR: str = "/api/v1"
    PROJECT_NAME: str = "Rice Disease Detection ML API"
    VERSION: str = "1.0.0"
    
    # Model Settings
    MODEL_PATH: str = "app/models"
    CNN_MODEL_NAME: str = "cnn_rice.h5"
    RF_MODEL_NAME: str = "rf_rice.pkl"
    LABEL_ENCODER_NAME: str = "label_encoder.pkl"
    
    # Image Settings
    IMAGE_SIZE: tuple = (224, 224)
    
    # Ensemble Settings
    CNN_WEIGHT: float = 0.7
    RF_WEIGHT: float = 0.3
    CONFIDENCE_THRESHOLD: float = 0.80
    
    # OpenAI Fallback
    OPENAI_API_KEY: str = ""
    USE_OPENAI_FALLBACK: bool = True
    
    class Config:
        env_file = ".env"
        case_sensitive = True

settings = Settings()

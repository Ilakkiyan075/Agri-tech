from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.routers import predict

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="ML-based Rice Disease Detection API using CNN and Random Forest"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(predict.router, prefix=settings.API_V1_STR)

@app.get("/")
async def root():
    return {
        "message": "Rice Disease Detection ML API",
        "version": settings.VERSION,
        "status": "running"
    }

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "models_loaded": True,  # TODO: Check if models are actually loaded
        "version": settings.VERSION
    }

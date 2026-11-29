
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.api.routes import auth, projects, tasks


app = FastAPI(
    title=settings.APP_NAME,
    description=settings.APP_DESCRIPTION,
    version=settings.APP_VERSION,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    origin.strip()
    for origin in settings.CORS_ORIGINS.split(",")
    if origin.strip()
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# Authentication endpoints
app.include_router(
    auth.router,
    prefix="/api/v1/auth",
    
    tags=["Authentication"],
)


# Project endpoints
app.include_router(
    projects.router,
    prefix="/api/v1/projects",
    tags=["Projects"],
)

# Task endpoints 
app.include_router(
    tasks.router,
    prefix="/api/v1/projects",
    tags=["Tasks"],
)

@app.get("/")
def read_root():
    return {
        "message": f"Welcome to {settings.APP_NAME}!",
        "status": "running",
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "application": settings.APP_NAME,
        "environment": settings.ENVIRONMENT,
    }

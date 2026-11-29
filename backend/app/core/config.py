
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    APP_NAME: str = "DevFlow AI"
    APP_VERSION: str = "1.0.0"
    APP_DESCRIPTION: str = "An AI-powered developer productivity platform."
    ENVIRONMENT: str = "development"
    CORS_ORIGINS: str = "http://localhost:5173"

    # PostgreSQL connection settings
    POSTGRES_USER: str = "devflow_user"
    POSTGRES_PASSWORD: str | None = None
    POSTGRES_DB: str = "devflow_db"
    POSTGRES_HOST: str = "localhost"
    POSTGRES_PORT: int = 5433
    DATABASE_URL: str | None = None

        # JWT authentication settings
    JWT_SECRET_KEY: str
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


settings = Settings()

from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file='.env', env_file_encoding='utf-8', extra='ignore')

    app_env: str = 'development'
    app_name: str = 'Facialysis Payments API'
    app_base_url: str = 'http://localhost:8001'

    frontend_success_url: str = 'http://localhost:5173/analysis?payment=success'
    frontend_cancel_url: str = 'http://localhost:5173/analysis?payment=cancel'
    frontend_billing_return_url: str = 'http://localhost:5173/analysis'

    stripe_secret_key: str = ''
    stripe_publishable_key: str = ''
    stripe_webhook_secret: str = ''

    stripe_price_1w_intro: str = ''
    stripe_price_4w_intro: str = ''
    stripe_price_12w_intro: str = ''

    stripe_price_upsell_pro: str = ''
    stripe_price_upsell_context: str = ''
    stripe_price_upsell_guide: str = ''

    supabase_url: str = ''
    supabase_anon_key: str = ''
    supabase_service_role_key: str = ''


@lru_cache
def get_settings() -> Settings:
    return Settings()

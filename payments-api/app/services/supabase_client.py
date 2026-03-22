import logging
from functools import lru_cache

from supabase import Client, create_client

from app.config import get_settings

logger = logging.getLogger(__name__)


@lru_cache
def get_supabase_client() -> Client:
    settings = get_settings()

    if not settings.supabase_url:
        raise RuntimeError('Missing SUPABASE_URL for Supabase client initialization')

    if not settings.supabase_service_role_key:
        raise RuntimeError('Missing SUPABASE_SERVICE_ROLE_KEY for Supabase client initialization')

    logger.info('Initializing Supabase client')
    return create_client(settings.supabase_url, settings.supabase_service_role_key)

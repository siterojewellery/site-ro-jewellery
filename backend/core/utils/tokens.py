import secrets
from django.core.cache import cache

def generate_request_token():
    token = secrets.token_urlsafe(128)
    cache.set(f"request_token_{token}", True, timeout=3600) # Expira em 1 hora
    return token

def validate_request_token(token):
    return cache.get(f"request_token_{token}") is not None
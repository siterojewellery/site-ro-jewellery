from rest_framework.permissions import BasePermission
from .utils.tokens import validate_request_token
from django.conf import settings

class RequestTokenPermission(BasePermission):
    def has_permission(self, request, view):
        if request.path.startswith('/api/init/'):
            return True
        token = request.headers.get('X-Request-Token')
        if not token or not validate_request_token(token):
            return False
        api_key = request.META.get('HTTP_X_API_KEY')
        return api_key == settings.API_KEY
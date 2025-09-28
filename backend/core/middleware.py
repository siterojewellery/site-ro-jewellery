# Middleware v4.3.2

from django.conf import settings

class SubdomainURLConfMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        host = request.get_host().split(':')[0]
        if host == settings.ADMIN_DOMAIN:
            request.urlconf = 'backend.admin_urls'
        response = self.get_response(request)
        
        return response

class APIKeyMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        if request.path.startswith('/api/') and not request.path.startswith('/api/init/'):
            request.META['HTTP_X_API_KEY'] = settings.API_KEY
        return self.get_response(request)
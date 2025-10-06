# Permissions v3.0.1

from rest_framework.permissions import BasePermission
from .utils.tokens import validate_request_token

class RequestTokenPermission(BasePermission):
    """
    Permissão customizada que valida o 'request_token' recebido via cookie.
    
    - Permite o acesso a /api/init/ para obter o token inicial.
    - Para todas as outras rotas, verifica se um 'request_token' válido existe nos cookies.
    - Isso fornece uma camada de segurança básica contra bots simples,
      enquanto permite que o frontend acesse os dados necessários.
    - A proteção contra CSRF para requisições 'unsafe' (POST, PUT) é 
      gerenciada pelo middleware do Django e pelo header X-CSRFToken.
    """
    message = 'Você não tem permissão para executar essa ação.'

    def has_permission(self, request, view):
        # A rota /api/init/ é sempre permitida para obter o token inicial.
        if request.path.startswith('/api/init/') or request.path.startswith('/init/'):
            return True

        # CORREÇÃO: Lê o token diretamente dos cookies enviados pelo navegador.
        token = request.COOKIES.get('request_token')
        
        # Se o token não existir ou não for válido no cache, a permissão é negada.
        if not token or not validate_request_token(token):
            return False

        # Se o token for válido, a permissão é concedida.
        # A proteção para POST/PUT (criar pedido, etc.) será feita pelo CSRFToken do Django.
        return True
# CoreUrls v7.2.0
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    InitAPIView,
    LojaViewSet,
    CategoriaViewSet,
    ProdutoViewSet,
    CotarFreteView,
    PedidoCreateView,
    MercadoPagoWebhookView
)

router = DefaultRouter()
router.register(r'lojas', LojaViewSet, basename='loja')
router.register(r'categorias', CategoriaViewSet, basename='categoria')
router.register(r'produtos', ProdutoViewSet, basename='produto')

urlpatterns = [
    path('', include(router.urls)),
    path('init/', InitAPIView.as_view(), name='init'),
    path('cotar-frete/', CotarFreteView.as_view(), name='cotar-frete'),
    path('pedidos/', PedidoCreateView.as_view(), name='pedido-create'),
    path('mp-webhook/', MercadoPagoWebhookView.as_view(), name='mp-webhook')
]
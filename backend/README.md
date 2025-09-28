# API da Loja Rô Alves Jewellery

Bem-vindo à documentação da API da loja Rô Alves Jewellery. Esta API é responsável por fornecer e gerenciar todas as informações de lojas, produtos, categorias e pedidos.

## URL Base

Todas as rotas da API são prefixadas com `/api/`. A URL base para o ambiente de desenvolvimento é:

`http://127.0.0.1:8000/api/`

## Autenticação e Segurança

A API utiliza um fluxo de permissão baseado em cookies para proteger os endpoints contra acesso não autorizado por bots simples, combinado com a proteção CSRF padrão do Django para operações de escrita.

O fluxo para um cliente (frontend) é o seguinte:

1.  **Inicialização:** Antes de fazer qualquer outra requisição, o cliente **deve** fazer uma chamada `GET` para o endpoint `/api/init/`.
2.  **Recebimento de Cookies:** Essa chamada inicial retornará dois cookies importantes:
      * `request_token`: Um token de sessão personalizado, com validade de 1 hora, que autoriza requisições de leitura (GET) aos outros endpoints.
      * `csrftoken`: O token padrão do Django para proteção contra Cross-Site Request Forgery.
3.  **Requisições Subsequentes:** O navegador irá anexar automaticamente os cookies `request_token` e `csrftoken` em todas as chamadas futuras para a API.
      * Para requisições "seguras" (GET), a presença de um `request_token` válido é suficiente.
      * Para requisições "inseguras" (POST, PUT, etc.), o cliente deve também enviar o valor do `csrftoken` no cabeçalho `X-CSRFToken`.

-----

## Endpoints da API

### 1\. Inicialização

#### `GET /api/init/`

Inicializa a sessão segura, gerando e retornando os cookies `request_token` e `csrftoken`. Esta deve ser a **primeira** requisição que o frontend faz para a API.

**Exemplo de Resposta (`200 OK`):**

```json
{
    "status": "Token gerado"
}
```

*A resposta também incluirá os cookies `request_token` e `csrftoken` no cabeçalho `Set-Cookie`.*

-----

### 2\. Lojas

#### `GET /api/lojas/`

Retorna uma lista com todas as informações públicas da(s) loja(s) cadastradas.

**Exemplo de Resposta (`200 OK`):**

```json
[
    {
        "id": "a1b2c3d4-e5f6-7890-1234-567890abcdef",
        "apelido": "Rô Alves Jewellery",
        "contato_loja": {
            "contato": {
                "nome": "Rô Alves",
                "sobrenome": "Jewellery",
                "cpf": "827.347.230-26",
                "email": "contato@jewellery.roalves.com.br",
                "whatsapp": "(11) 99999-9999"
            },
            "instagram": "@roalves_jewellery",
            "cnpj": "14.946.698/0001-47"
        },
        "enderecos": [
            {
                "cep": "22231-020",
                "logradouro": "Rua Farani",
                "numero": 3,
                "complemento": null,
                "bairro": "Botafogo",
                "cidade": "Rio de Janeiro",
                "uf": "RJ"
            }
        ]
    }
]
```

-----

### 3\. Categorias

#### `GET /api/categorias/`

Retorna uma lista de todas as categorias, incluindo a primeira imagem, sua thumbnail e informações da loja.

**Exemplo de Resposta (`200 OK`):**

```json
[
    {
        "id": "f4g5h6j7-k8l9-1011-1213-141516abcdef",
        "nome_categoria": "Anel",
        "nome_plural": "Anéis",
        "loja": {
            "id": "a1b2c3d4-e5f6-7890-1234-567890abcdef",
            "apelido": "Rô Alves Jewellery"
        },
        "primeira_imagem": "http://127.0.0.1:8000/media/images/exemplo_anel.webp",
        "primeiro_thumbnail": "http://127.0.0.1:8000/media/images/thumbnails/exemplo_anel_thumbnail.webp"
    }
]
```

#### `GET /api/categorias/top/{n}/`

Retorna as `n` categorias com mais produtos.

  * **Exemplo:** `/api/categorias/top/5/`

-----

### 4\. Produtos

#### `GET /api/produtos/`

Retorna uma lista resumida de produtos, ideal para páginas de listagem.

**Query Parameters (Filtros):**

  * `q` (opcional): Filtra produtos por um termo de busca no nome, descrição ou categoria.
      * Exemplo: `/api/produtos/?q=solitário`
  * `categorias__id` (opcional): Filtra produtos pelo ID de uma categoria.
      * Exemplo: `/api/produtos/?categorias__id=f4g5h6j7...`

**Exemplo de Resposta (`200 OK`):**

```json
[
    {
        "id": "uuid-do-produto-1",
        "nome": "Anel Solitário de Prata",
        "preco": "250.00",
        "categorias": [
            {
                "id": "f4g5h6j7-k8l9-1011-1213-141516abcdef",
                "nome_categoria": "Anel"
            }
        ],
        "primeira_imagem": "http://127.0.0.1:8000/media/images/anel_solitario.webp",
        "primeiro_thumbnail": "http://127.0.0.1:8000/media/images/thumbnails/anel_solitario_thumbnail.webp"
    }
]
```

#### `GET /api/produtos/{id}/`

Retorna as informações detalhadas de um único produto.

**Exemplo de Resposta (`200 OK`):**

```json
{
    "id": "uuid-do-produto-1",
    "nome": "Anel Solitário de Prata",
    "descricao": "Um anel elegante feito em prata 925 com uma zircônia central.",
    "preco": "250.00",
    "qtd_disponivel": 10,
    "peso": "0.30",
    "comprimento": "10.00",
    "largura": "10.00",
    "altura": "5.00",
    "dias_para_disponibilizar": 3,
    "categorias": [
        {"id": "f4g5h6j7-k8l9-1011-1213-141516abcdef", "nome_categoria": "Anel"}
    ],
    "imagens": [
        {
            "imagem": "http://127.0.0.1:8000/media/images/anel_frente.webp",
            "thumbnail": "http://127.0.0.1:8000/media/images/thumbnails/anel_frente_thumbnail.webp"
        }
    ],
    "detalhes": [
        { "propriedade": "Material", "descricao": "Prata 925" }
    ],
    "tamanhos": [
        { "id": "uuid-tamanho-15", "tamanho": { "nome": "Anel", "valor": "15" } }
    ]
}
```

#### `GET /api/produtos/{id}/relacionados/`

Retorna uma lista de até 7 produtos relacionados, com base nas categorias do produto principal.

-----

### 5\. Frete

#### `POST /api/cotar-frete/`

Calcula as opções de frete para uma lista de itens e um CEP de destino.

**Exemplo de Request Body:**

```json
{
    "cep_destino": "22220-001",
    "itens": [
        {
            "produto_id": "uuid-do-produto-1",
            "quantidade": 1
        }
    ]
}
```

**Exemplo de Resposta (`200 OK`):**

```json
[
    {
        "id": 1,
        "name": "PAC",
        "price": "21.50",
        "delivery_time": 8
    },
    {
        "id": 2,
        "name": "SEDEX",
        "price": "35.80",
        "delivery_time": 3
    }
]
```

-----

### 6\. Pedidos

#### `POST /api/pedidos/`

Cria um novo pedido e gera a URL para pagamento via Mercado Pago.

**Exemplo de Request Body:**

```json
{
    "contato_cliente": {
        "nome": "Ana",
        "sobrenome": "Silva",
        "cpf": "111.222.333-44",
        "email": "ana.silva@email.com",
        "whatsapp": "(11) 98888-7777"
    },
    "endereco_entrega": {
        "cep": "01311-000",
        "logradouro": "Avenida Paulista",
        "numero": 1500,
        "complemento": "Apto 505",
        "bairro": "Bela Vista",
        "cidade": "São Paulo",
        "uf": "SP"
    },
    "itens": [
        {
            "tamanho_id": "uuid-tamanho-15",
            "quantidade": 1
        }
    ],
    "frete_escolhido": {
        "transportadora": "Correios",
        "servico_id": 1,
        "preco_frete": "21.50",
        "entrega_estimada_dias": 8
    }
}
```

**Exemplo de Resposta (`201 Created`):**

```json
{
    "id": "uuid-do-novo-pedido",
    "status": "Aguardando Pagamento",
    "url_pagamento": "https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=...",
    "data_hora_criacao": "2025-09-15T05:30:00.123456-03:00"
}
```
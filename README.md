# Website-Rosana

Projeto para o website e API da joalheria da cliente Rosana. Stack: Django REST + React/Vite, Docker + Nginx + Postgres.

## Executar com Docker

1.  Crie um arquivo `.env` na raiz com as variáveis de ambiente. Você pode usar o `.env-template` como base.

2.  Build e subida dos serviços:

    ```
    docker compose up --build
    ```

O backend expõe a API no container `backend` (porta 8000 interna) e o Nginx publica o frontend na porta `82` local (`http://localhost:82`).

## Desenvolvimento (hot reload)

**Pré-requisitos**

  - Docker e Docker Compose instalados.
  - Arquivo `.env` na raiz com as variáveis. Para desenvolvimento, use:
      - `VITE_API_URL=http://localhost:8000`

**Como iniciar**
  - Edite o arquivo docker-compose.override e descomente os serviços para hot reload.
  
  - Suba os serviços de desenvolvimento (o override já habilita hot reload):
      - `docker compose up`
      - Opcionalmente, para evitar subir o Nginx de produção: `docker compose up backend db_postgres frontend-dev`

**Serviços e URLs**

  - Para desenvolvimento:
    - Frontend (Vite + HMR): `http://localhost:5173`
    - Backend (Django autoreload): `http://localhost:8000`
    - Admin (Django): `http://localhost:8000/admin`
  - Atualmente em produção:
    - Frontend (Vite + HMR): `https://compilerhub.store`
    - API (DRF API): `https://api.compilerhub.store`
    - Admin (Django): `https://admin.compilerhub.store`
  
## Deploy isolado (frontend e backend)

Para simplificar releases independentes, este repositório agora possui scripts e targets que permitem publicar apenas o frontend (nginx) ou apenas o backend, sem reiniciar os demais serviços.

  - **Build isolado:**

      - `make build-frontend` (imagem do nginx que serve o bundle do Vite)
      - `make build-backend` (imagem do Django + Gunicorn)

  - **Deploy isolado (sem rebuild):**

      - `make deploy-frontend` (sobe/aplica somente `nginx` com `--no-deps`)
      - `make deploy-backend` (sobe/aplica somente `backend` com `--no-deps`)

  - **Deploy isolado com build no mesmo passo:**

      - `BUILD=1 make deploy-frontend`
      - `BUILD=1 make deploy-backend`

## Deploy em PaaS (Render/Heroku)

Este repo já está preparado para deploys em PaaS com serviços separados.

### Render.com

  - **Arquivo:** `render.yaml` na raiz define dois serviços:
      - `rosana-backend` (Web Service via Dockerfile `backend/Dockerfile`).
      - `rosana-frontend` (Static Site buildando `frontend/` e publicando `dist/`).
  - **Backend:**
      - Ajuste as variáveis sensíveis no dashboard do Render (as chaves com `sync: false`).
      - Opcional: aumente o disco `media` caso use uploads.
  - **Frontend:**
      - Defina `VITE_API_URL` apontando para a URL do backend Render.
      - Faça o primeiro deploy via “New +” → “Blueprint” apontando para o repo.

### Heroku (Container Registry)

  - **Pré-requisitos:** Heroku CLI logado (`heroku login`) e apps criados:
      - Um app para o backend (ex.: `rosana-backend`)
      - Um app para o frontend (ex.: `rosana-frontend`)
  - **Backend** (usa `backend/Dockerfile` e respeita `$PORT`):
      - `HEROKU_BACKEND_APP=rosana-backend make deploy-heroku-backend`
  - **Frontend** (usa `frontend/Dockerfile` com Nginx ouvindo `$PORT`):
      - `HEROKU_FRONTEND_APP=rosana-frontend make deploy-heroku-frontend`
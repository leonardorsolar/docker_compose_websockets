# Chat WebSocket

Chat em tempo real com React + Vite (frontend) e Node.js + Socket.IO (backend).

## Arquitetura

```
Navegador → nginx (porta 80) → arquivos estáticos React (build do Vite)
         ↘ Socket.IO client → Node.js (porta 3001) → Socket.IO server
```

O **nginx** serve os arquivos estáticos do React (gerados pelo `vite build`) na porta 80. O Socket.IO client no navegador conecta-se diretamente ao servidor Node.js na porta 3001 — o nginx não faz proxy do WebSocket, apenas serve o frontend.

### Por que nginx?

Em produção, usar nginx para servir arquivos estáticos é mais eficiente e seguro que o `vite dev` ou `vite preview`. O Vite roda apenas durante o build (gerando os arquivos em `dist/`), e o nginx entrega esses arquivos com alto desempenho.

```
Dockerfile (multi-stage):
  Stage 1 (build)  → node:20-alpine + Vite → compila o React para dist/
  Stage 2 (serve)  → nginx:alpine          → copia dist/ e serve na porta 80
```

## Executar com Docker

```bash
docker compose up --build
```

- **Frontend**: http://localhost
- **Servidor Socket.IO**: http://localhost:3001

## Executar sem Docker

```bash
# Terminal 1 - servidor
cd chat-server
npm install
node server.js

# Terminal 2 - frontend
cd chat-front
npm install
npm run dev
```

- **Frontend**: http://localhost:5173
- **Servidor Socket.IO**: http://localhost:3001

Comandos úteis

## Subir:

docker compose up

O Docker cria:

Container:
chat-front
chat-server

Rede:
meu-projeto_default

## Rebuild:

docker compose up --build

## Em segundo plano:

docker compose up -d

## Ver logs:

docker compose logs -f

## Parar:

docker compose down

docker compose down acontece o seguinte:
✅ Os containers são parados.
✅ Os containers são removidos.
✅ A rede criada pelo Compose é removida.
❌ As imagens não são removidas.
❌ Os volumes nomeados não são removidos (a menos que você peça).


## apagar tudo
E se eu quiser apagar tudo?

docker compose down -v

Qual usar no dia a dia?
docker compose stop: quando você quer apenas interromper a execução e retomá-la depois com docker compose start.
docker compose down: quando terminou o trabalho e deseja limpar os containers e a rede, mas manter imagens e volumes.
docker compose down -v: quando quer começar do zero, inclusive apagando dados persistidos em volumes.
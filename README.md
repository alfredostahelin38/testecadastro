# Mark-X Web com OpenAI API

Versão web inspirada no projeto [FatihMakes/Mark-X](https://github.com/FatihMakes/Mark-X), usando sua chave da OpenAI no backend (sem expor no navegador).

## Requisitos

- Node.js 18+
- Chave de API da OpenAI

## Instalação

```bash
npm install
cp .env.example .env
```

## Configuração (`.env`)

```env
OPENAI_API_KEY=sua_chave_aqui
OPENAI_MODEL=gpt-4.1-mini
PORT=3000
```

## Executar

```bash
npm start
```

Abra: `http://localhost:3000`

## Endpoints

- `GET /api/health`: status do servidor e modelo em uso
- `POST /api/chat`: recebe `{ messages: [...] }` e retorna `{ reply: "..." }`

## Segurança

- Nunca coloque sua chave no frontend.
- Deixe a chave apenas no `.env` (arquivo já ignorado pelo Git).

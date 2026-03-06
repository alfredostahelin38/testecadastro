# Mark-X Web com OpenAI API

Versão web inspirada no projeto [FatihMakes/Mark-X](https://github.com/FatihMakes/Mark-X), usando sua chave da OpenAI no backend (sem expor no navegador).

## Requisitos

- Node.js 18+
- Chave de API da OpenAI

## Passo a passo rápido (funcionando em 3 minutos)

1. Instale dependências:

```bash
npm install
```

2. Crie o arquivo de ambiente:

```bash
cp .env.example .env
```

3. Edite o `.env` e preencha sua chave:

```env
OPENAI_API_KEY=sua_chave_aqui
OPENAI_MODEL=gpt-4.1-mini
PORT=3000
```

4. Suba o servidor:

```bash
npm start
```

5. Abra no navegador:

- `http://localhost:3000`

---

## Teste rápido da API (sem frontend)

Com o servidor rodando, teste:

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"messages":[{"role":"user","content":"Olá, tudo bem?"}]}'
```

Se estiver tudo certo, você recebe JSON com `reply`.

---

## Problemas comuns (e como resolver)

### 1) `OPENAI_API_KEY não configurada no servidor`

- Verifique se o arquivo `.env` existe na raiz do projeto.
- Verifique se a linha está assim (sem aspas extras):

```env
OPENAI_API_KEY=sk-...
```

- Reinicie o servidor após editar `.env`.

### 2) Porta em uso (`EADDRINUSE`)

Troque a porta no `.env`:

```env
PORT=3001
```

Depois rode `npm start` de novo e acesse `http://localhost:3001`.

### 3) Erro 401/429 da OpenAI

- 401: chave inválida/revogada.
- 429: limite de uso/crédito.

Nesse caso, valide sua chave e billing no painel da OpenAI.

---

## Endpoints

- `GET /api/health`: status do servidor e modelo em uso
- `POST /api/chat`: recebe `{ messages: [...] }` e retorna `{ reply: "..." }`

## Segurança

- Nunca coloque sua chave no frontend.
- Deixe a chave apenas no `.env` (arquivo já ignorado pelo Git).

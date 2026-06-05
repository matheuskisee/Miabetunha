# 🌿 MIA AI — A Inteligência da Floresta

IA conversacional com identidade amazônica, interface estilo Claude, pronta para deploy no Vercel.

## ⚡ Deploy no Vercel (3 passos)

### 1. Suba o projeto no GitHub
```bash
git init
git add .
git commit -m "MIA AI - primeira versão"
git remote add origin https://github.com/SEU_USUARIO/mia-ai.git
git push -u origin main
```

### 2. Importe no Vercel
- Acesse [vercel.com](https://vercel.com) → "Add New Project"
- Selecione o repositório `mia-ai`
- Framework: **Vite** (detectado automaticamente)

### 3. Configure a variável de ambiente
No painel do Vercel → Settings → Environment Variables:
```
VITE_ANTHROPIC_API_KEY = sua_chave_da_anthropic
```

> Obtenha sua API Key em: https://console.anthropic.com

Clique em **Deploy** — pronto! 🚀

---

## 🔧 Rodar localmente

```bash
# 1. Instale dependências
npm install

# 2. Crie o arquivo .env
cp .env.example .env
# Edite .env e adicione sua VITE_ANTHROPIC_API_KEY

# 3. Inicie o servidor
npm run dev
```

Acesse: http://localhost:3000

---

## 📁 Estrutura do projeto

```
mia-ai/
├── src/
│   ├── components/
│   │   ├── Cursor.jsx          # Cursor personalizado
│   │   ├── MiaLogo.jsx         # Logo SVG da MIA
│   │   ├── MessageBubble.jsx   # Balão de mensagem com markdown
│   │   └── MessageBubble.module.css
│   ├── context/
│   │   ├── AuthContext.jsx     # Autenticação local
│   │   └── ChatContext.jsx     # Gerenciamento do chat + API
│   ├── pages/
│   │   ├── Landing.jsx         # Página inicial
│   │   ├── Landing.module.css
│   │   ├── Login.jsx           # Login + Cadastro
│   │   ├── Login.module.css
│   │   ├── Chat.jsx            # Interface de chat
│   │   └── Chat.module.css
│   ├── styles/
│   │   └── global.css          # Variáveis e estilos globais
│   ├── App.jsx                 # Rotas
│   └── main.jsx                # Entry point
├── index.html
├── vite.config.js
├── vercel.json                 # Configuração SPA
├── package.json
└── .env.example
```

---

## 🤖 Sobre a MIA

MIA é uma IA com personalidade única, programada para:
- Responder sempre em português brasileiro
- Ter uma identidade amazônica calorosa
- Nunca revelar que é baseada em Claude/Anthropic
- Usar markdown nas respostas (listas, código, etc.)

**Stack:** React 18 + Vite + React Router + CSS Modules  
**IA:** Anthropic claude-sonnet-4 via API direta  
**Hospedagem:** Vercel (free tier suportado)

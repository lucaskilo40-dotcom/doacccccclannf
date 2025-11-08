# 🐾 Refúgio da Tia Rê - Sistema de Doações PIX

Sistema de doações integrado com a API PIX da Asset Pagamentos.

---

## 📚 Documentação

### 🚀 Para Começar
- **[INICIO_RAPIDO.md](INICIO_RAPIDO.md)** - Guia rápido em 3 passos para testar localmente

### 🔧 Correções Realizadas
- **[CORRECOES_API_PIX.md](CORRECOES_API_PIX.md)** - Detalhes de todos os problemas corrigidos na integração

### 🧪 Testes Avançados
- **[TESTE_LOCAL.md](TESTE_LOCAL.md)** - Guia completo com debugging e troubleshooting

---

## ⚡ Quick Start

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar variáveis de ambiente
Certifique-se que o arquivo `.env` está preenchido:
```env
ASSET_SECRET_KEY=sua_chave_aqui
ASSET_COMPANY_ID=seu_id_aqui
```

### 3. Iniciar servidor local
```bash
npm run dev
```

### 4. Testar
- Navegador: http://localhost:8888
- Script: `npm run test-pix`

---

## 🛠️ Scripts Disponíveis

```bash
npm run dev        # Inicia servidor local com Netlify Dev
npm run serve      # Servidor HTTP simples
npm run test-pix   # Testa a API PIX rapidamente
```

---

## 📁 Estrutura do Projeto

```
├── index.html                          # Página principal
├── .env                                # Variáveis de ambiente (não versionar!)
├── netlify/
│   └── functions/
│       └── createPix.js               # ✅ Function PIX corrigida
├── js/
│   └── script.js                      # JavaScript frontend
├── css/
│   └── style.css                      # Estilos
├── test-pix.js                        # Script de teste
├── INICIO_RAPIDO.md                   # 🚀 Comece por aqui!
├── CORRECOES_API_PIX.md              # Documentação das correções
└── TESTE_LOCAL.md                     # Guia de testes avançado
```

---

## ✅ O Que Foi Corrigido

### 1. Autenticação
- ❌ Estava: `Basic base64(secretKey:companyId)`
- ✅ Agora: `Basic base64(secretKey)`

### 2. Estrutura Customer
- ❌ Campo `company` removido
- ✅ `documentType` e `taxId` em camelCase correto

### 3. Nomenclatura
- ✅ Todos os campos seguem o padrão da API

**Detalhes completos:** [CORRECOES_API_PIX.md](CORRECOES_API_PIX.md)

---

## 🔐 Variáveis de Ambiente Necessárias

```env
# Credenciais Asset Pagamentos
ASSET_SECRET_KEY=                    # Chave secreta da API
ASSET_COMPANY_ID=                    # ID da empresa

# Dados do cliente padrão
ASSET_CUSTOMER_NAME=Doação Online
ASSET_CUSTOMER_EMAIL=contato@refugiotiare.com
ASSET_CUSTOMER_PHONE=+5511952111722
ASSET_CUSTOMER_DOCUMENT_TYPE=CPF
ASSET_CUSTOMER_TAX_ID=00000000000

# Endereço
ASSET_CUSTOMER_ZIP=08633340
ASSET_CUSTOMER_CITY=Suzano
ASSET_CUSTOMER_STATE=SP
ASSET_CUSTOMER_DISTRICT=Estância Piratininga
ASSET_CUSTOMER_STREET=Estrada Piratininga
ASSET_CUSTOMER_NUMBER=1050

# Configurações PIX
PIX_EXPIRATION_MINUTES=30
PIX_MIN_AMOUNT=20
```

---

## 🚀 Deploy no Netlify

### ⚠️ IMPORTANTE - Configure as Variáveis Primeiro!

**O arquivo `.env` NÃO sobe automaticamente!**

Você **PRECISA** configurar as variáveis de ambiente no Netlify antes do deploy.

📘 **Guia Completo:** [DEPLOY_NETLIFY.md](DEPLOY_NETLIFY.md)

### Deploy Rápido (3 Comandos):

```powershell
# 1. Configure as variáveis essenciais
netlify env:set ASSET_SECRET_KEY "sk_live_SUA_CHAVE_REAL"
netlify env:set ASSET_COMPANY_ID "eee3d77a-6313-47f0-b727-66cee9dbd846"

# 2. Deploy de teste
netlify deploy

# 3. Se funcionar, deploy produção
netlify deploy --prod
```

### ou Configure via Painel Web:
1. Acesse: https://app.netlify.com
2. Entre no seu site
3. **Site settings** → **Environment variables**
4. Adicione **todas** as variáveis do `.env`

**Detalhes completos:** [DEPLOY_NETLIFY.md](DEPLOY_NETLIFY.md)

---

## 🧪 Testando a Integração

### Método 1: Navegador
1. Rode `npm run dev`
2. Acesse http://localhost:8888
3. Clique em "Quero Ajudar"
4. Teste a geração de PIX

### Método 2: Script
```bash
npm run test-pix        # Testa com R$ 50.00
npm run test-pix 100    # Testa com R$ 100.00
```

### Método 3: cURL
```bash
curl -X POST http://localhost:8888/.netlify/functions/createPix \
  -H "Content-Type: application/json" \
  -d '{"amount": 50.00}'
```

---

## 🐞 Troubleshooting

### Erro 401 (Unauthorized)
- Verifique se `ASSET_SECRET_KEY` está correta no `.env`
- Certifique-se de não incluir o `ASSET_COMPANY_ID` na autenticação

### Erro 400 (Bad Request)
- Verifique a estrutura do payload
- Confirme que os campos estão em camelCase
- Veja os logs com `netlify dev --debug`

### Erro 500 (Internal Server Error)
- Problema no servidor da Asset Pagamentos
- Verifique se suas credenciais são válidas
- Entre em contato com o suporte da Asset

**Mais detalhes:** [TESTE_LOCAL.md](TESTE_LOCAL.md)

---

## 📊 Fluxo da Aplicação

```
1. Usuário clica em "Quero Ajudar"
   ↓
2. Modal de doação abre
   ↓
3. Usuário digita valor
   ↓
4. Frontend chama /.netlify/functions/createPix
   ↓
5. Function valida e faz requisição para Asset API
   ↓
6. Asset retorna QR Code e código PIX
   ↓
7. Frontend exibe para o usuário
```

---

## 📞 Suporte

### Documentação Asset Pagamentos
- https://assetpagamentos.readme.io

### Contato Refúgio
- **Email:** contato@refugiotiare.com
- **WhatsApp:** +55 11 95211-1722

---

## 📝 Licença

Projeto privado - Refúgio da Tia Rê © 2025

---

## 🙏 Agradecimentos

Feito com ❤️ para ajudar os animais do Refúgio da Tia Rê
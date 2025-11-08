#!/bin/bash

# Script para configurar variáveis de ambiente no Netlify
# Usage: bash setup-netlify-env.sh

echo "🚀 Configurando variáveis de ambiente no Netlify..."
echo ""

# Ler SECRET_KEY
read -p "Cole sua ASSET_SECRET_KEY (sk_live_...): " SECRET_KEY

if [ -z "$SECRET_KEY" ]; then
    echo "❌ Secret Key não pode ser vazia!"
    exit 1
fi

echo ""
echo "📝 Configurando variáveis..."
echo ""

# Configurar variáveis essenciais
netlify env:set ASSET_SECRET_KEY "$SECRET_KEY"
netlify env:set ASSET_COMPANY_ID "eee3d77a-6313-47f0-b727-66cee9dbd846"

# Configurar dados do cliente
netlify env:set ASSET_CUSTOMER_NAME "Doação Online"
netlify env:set ASSET_CUSTOMER_EMAIL "contato@refugiotiare.com"
netlify env:set ASSET_CUSTOMER_PHONE "+5511952111722"
netlify env:set ASSET_CUSTOMER_DOCUMENT_TYPE "CPF"
netlify env:set ASSET_CUSTOMER_TAX_ID "00000000000"

# Configurar endereço
netlify env:set ASSET_CUSTOMER_ZIP "08633340"
netlify env:set ASSET_CUSTOMER_CITY "Suzano"
netlify env:set ASSET_CUSTOMER_STATE "SP"
netlify env:set ASSET_CUSTOMER_DISTRICT "Estância Piratininga"
netlify env:set ASSET_CUSTOMER_STREET "Estrada Piratininga"
netlify env:set ASSET_CUSTOMER_NUMBER "1050"
netlify env:set ASSET_CUSTOMER_COMPLEMENT ""

# Configurar shipping
netlify env:set ASSET_SHIPPING_STREET "Estrada Piratininga"
netlify env:set ASSET_SHIPPING_NUMBER "1050"
netlify env:set ASSET_SHIPPING_DISTRICT "Estância Piratininga"
netlify env:set ASSET_SHIPPING_CITY "Suzano"
netlify env:set ASSET_SHIPPING_STATE "SP"
netlify env:set ASSET_SHIPPING_COUNTRY "BR"
netlify env:set ASSET_SHIPPING_ZIP "08633340"

# Configurar PIX
netlify env:set PIX_EXPIRATION_MINUTES "30"
netlify env:set PIX_MIN_AMOUNT "20"

echo ""
echo "✅ Todas as variáveis foram configuradas!"
echo ""
echo "🧪 Próximo passo - Deploy de teste:"
echo "   netlify deploy"
echo ""
echo "🚀 Se funcionar, deploy produção:"
echo "   netlify deploy --prod"
echo ""
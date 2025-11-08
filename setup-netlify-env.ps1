# Script PowerShell para configurar variáveis de ambiente no Netlify
# Usage: .\setup-netlify-env.ps1

Write-Host "🚀 Configurando variáveis de ambiente no Netlify..." -ForegroundColor Cyan
Write-Host ""

# Ler SECRET_KEY
$SECRET_KEY = Read-Host "Cole sua ASSET_SECRET_KEY (sk_live_...)"

if ([string]::IsNullOrWhiteSpace($SECRET_KEY)) {
    Write-Host "❌ Secret Key não pode ser vazia!" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "📝 Configurando variáveis..." -ForegroundColor Yellow
Write-Host ""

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

Write-Host ""
Write-Host "✅ Todas as variáveis foram configuradas!" -ForegroundColor Green
Write-Host ""
Write-Host "🧪 Próximo passo - Deploy de teste:" -ForegroundColor Cyan
Write-Host "   netlify deploy" -ForegroundColor White
Write-Host ""
Write-Host "🚀 Se funcionar, deploy produção:" -ForegroundColor Cyan
Write-Host "   netlify deploy --prod" -ForegroundColor White
Write-Host ""
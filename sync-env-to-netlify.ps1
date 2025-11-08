# Script para sincronizar .env com Netlify automaticamente
# Usage: .\sync-env-to-netlify.ps1

Write-Host "🔄 Sincronizando variáveis do .env para o Netlify..." -ForegroundColor Cyan
Write-Host ""

# Verificar se .env existe
if (-not (Test-Path ".env")) {
    Write-Host "❌ Arquivo .env não encontrado!" -ForegroundColor Red
    exit 1
}

# Ler o arquivo .env
$envLines = Get-Content ".env"
$count = 0
$errors = 0

Write-Host "📝 Lendo variáveis do .env..." -ForegroundColor Yellow
Write-Host ""

foreach ($line in $envLines) {
    # Ignorar linhas vazias e comentários
    if ([string]::IsNullOrWhiteSpace($line) -or $line.StartsWith("#")) {
        continue
    }
    
    # Parse linha no formato KEY=VALUE
    $parts = $line.Split('=', 2)
    if ($parts.Length -eq 2) {
        $key = $parts[0].Trim()
        $value = $parts[1].Trim()
        
        Write-Host "📤 Configurando: $key" -ForegroundColor Gray
        
        try {
            # Executar netlify env:set
            npx netlify env:set $key "$value"
            
            if ($LASTEXITCODE -eq 0) {
                $count++
            } else {
                Write-Host "   ⚠️  Erro ao configurar $key" -ForegroundColor Yellow
                $errors++
            }
        } catch {
            Write-Host "   ❌ Falha ao configurar $key" -ForegroundColor Red
            $errors++
        }
    }
}

Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host "✅ Concluído!" -ForegroundColor Green
Write-Host "   Configuradas: $count variáveis" -ForegroundColor White
if ($errors -gt 0) {
    Write-Host "   Erros: $errors variáveis" -ForegroundColor Yellow
}
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host ""

# Verificar variáveis configuradas
Write-Host "🔍 Verificando variáveis configuradas no Netlify..." -ForegroundColor Cyan
npx netlify env:list

Write-Host ""
Write-Host "🎉 Variáveis sincronizadas com sucesso!" -ForegroundColor Green
Write-Host ""
Write-Host "🚀 Próximos passos:" -ForegroundColor Cyan
Write-Host "   1. Faça commit das alterações:" -ForegroundColor White
Write-Host "      git add ." -ForegroundColor Gray
Write-Host "      git commit -m ""Integração PIX corrigida""" -ForegroundColor Gray
Write-Host "      git push" -ForegroundColor Gray
Write-Host ""
Write-Host "   2. O Netlify fará deploy automático!" -ForegroundColor White
Write-Host ""
Write-Host "   OU deploy manual:" -ForegroundColor White
Write-Host "      npx netlify deploy --prod" -ForegroundColor Gray
Write-Host ""
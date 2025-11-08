#!/usr/bin/env node

/**
 * Script de Teste Rápido - API PIX
 * 
 * Usage:
 *   node test-pix.js
 *   node test-pix.js 75.50
 */

const https = require('https');
const http = require('http');

// Configuração
const AMOUNT = parseFloat(process.argv[2]) || 50.00;
const LOCAL_URL = 'http://localhost:8888/.netlify/functions/createPix';

console.log('🧪 Testando API PIX localmente...\n');
console.log(`💰 Valor: R$ ${AMOUNT.toFixed(2)}`);
console.log(`📍 Endpoint: ${LOCAL_URL}\n`);
console.log('⏳ Aguarde...\n');

// Payload de teste
const payload = JSON.stringify({
    amount: AMOUNT,
    description: 'Teste de Doação',
    metadata: {
        test: true,
        timestamp: new Date().toISOString()
    }
});

// Configurar requisição
const url = new URL(LOCAL_URL);
const options = {
    hostname: url.hostname,
    port: url.port,
    path: url.pathname,
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload)
    }
};

// Fazer requisição
const req = http.request(options, (res) => {
    let data = '';

    console.log(`📊 Status Code: ${res.statusCode}\n`);

    res.on('data', (chunk) => {
        data += chunk;
    });

    res.on('end', () => {
        try {
            const response = JSON.parse(data);

            if (res.statusCode === 200) {
                console.log('✅ SUCESSO!\n');
                
                // Verificar se tem PIX
                if (response.pix || response.qrCodeImage || response.copyPaste) {
                    console.log('🎉 PIX Gerado com sucesso!\n');
                    
                    // Tentar encontrar o payload PIX
                    const pixData = response.pix || response;
                    
                    if (pixData.qrCodeImage || pixData.qr_code_image) {
                        console.log('📸 QR Code: [IMAGEM BASE64 GERADA]');
                    }
                    
                    if (pixData.copyPaste || pixData.copy_paste || pixData.payload) {
                        const code = pixData.copyPaste || pixData.copy_paste || pixData.payload;
                        console.log('📋 Código Copia-e-Cola (primeiros 50 caracteres):');
                        console.log(`   ${code.substring(0, 50)}...`);
                    }
                    
                    if (pixData.expiresAt || pixData.expires_at) {
                        console.log(`⏰ Expira em: ${pixData.expiresAt || pixData.expires_at}`);
                    }
                } else {
                    console.log('⚠️  Resposta recebida, mas formato inesperado:');
                    console.log(JSON.stringify(response, null, 2));
                }
            } else {
                console.log('❌ ERRO!\n');
                console.log('Detalhes:');
                console.log(JSON.stringify(response, null, 2));
            }
        } catch (error) {
            console.log('❌ Erro ao processar resposta:');
            console.log(data);
        }
        
        console.log('\n' + '='.repeat(60));
    });
});

req.on('error', (error) => {
    console.log('❌ ERRO DE CONEXÃO!\n');
    console.log('Possíveis causas:');
    console.log('1. Servidor não está rodando (rode: netlify dev)');
    console.log('2. Porta incorreta (verifique se é 8888)');
    console.log('3. Problema de rede local\n');
    console.log(`Detalhes técnicos: ${error.message}`);
    console.log('\n' + '='.repeat(60));
});

// Enviar requisição
req.write(payload);
req.end();
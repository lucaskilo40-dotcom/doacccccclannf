const PIX_API_URL = 'https://api.assetpagamentos.com/functions/v1/transactions';

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST,OPTIONS'
};

const fetchFn = async (...args) => {
    if (typeof fetch === 'function') {
        return fetch(...args);
    }

    const { default: nodeFetch } = await import('node-fetch');
    return nodeFetch(...args);
};

exports.handler = async (event) => {
    if (event.httpMethod === 'OPTIONS') {
        return {
            statusCode: 204,
            headers: corsHeaders,
            body: ''
        };
    }

    if (event.httpMethod !== 'POST') {
        return {
            statusCode: 405,
            headers: corsHeaders,
            body: JSON.stringify({ error: 'Method not allowed' })
        };
    }

    let parsedBody;

    try {
        parsedBody = JSON.parse(event.body || '{}');
    } catch (error) {
        return {
            statusCode: 400,
            headers: corsHeaders,
            body: JSON.stringify({ error: 'Corpo JSON inválido.' })
        };
    }

    const amount = Number(parsedBody.amount);

    if (!Number.isFinite(amount) || amount <= 0) {
        return {
            statusCode: 400,
            headers: corsHeaders,
            body: JSON.stringify({ error: 'Valor da doação inválido.' })
        };
    }

    const minAmount = Number(process.env.PIX_MIN_AMOUNT || 20);

    if (amount < minAmount) {
        return {
            statusCode: 400,
            headers: corsHeaders,
            body: JSON.stringify({ error: `O valor mínimo permitido é R$ ${minAmount.toFixed(2)}.` })
        };
    }

    const secretKey = process.env.ASSET_SECRET_KEY;
    const companyId = process.env.ASSET_COMPANY_ID;

    if (!secretKey || !companyId) {
        console.error('❌ Credenciais não encontradas!');
        console.error('ASSET_SECRET_KEY existe?', !!secretKey);
        console.error('ASSET_COMPANY_ID existe?', !!companyId);
        return {
            statusCode: 500,
            headers: corsHeaders,
            body: JSON.stringify({ error: 'Credenciais Asset Pagamentos não configuradas no servidor.' })
        };
    }

    console.log('🔐 Autenticação:');
    console.log('   Secret Key (primeiros 20 chars):', secretKey.substring(0, 20) + '...');
    console.log('   Company ID:', companyId);
    
    const pixPayload = buildPixPayload(amount, parsedBody, companyId);
    
    console.log('📤 Payload sendo enviado:');
    console.log(JSON.stringify(pixPayload, null, 2));

    const authHeader = `Basic ${Buffer.from(secretKey, 'utf8').toString('base64')}`;
    console.log('🔑 Authorization Header (primeiros 30 chars):', authHeader.substring(0, 30) + '...');

    try {
        const response = await fetchFn(PIX_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': authHeader
            },
            body: JSON.stringify(pixPayload)
        });

        const rawBody = await response.text();
        let jsonBody = null;

        console.log('📨 Response Status:', response.status);
        console.log('📨 Response Body:', rawBody.substring(0, 200));

        try {
            jsonBody = JSON.parse(rawBody);
        } catch (error) {
            jsonBody = { raw: rawBody };
        }

        if (!response.ok) {
            console.error('❌ Erro da API Asset:');
            console.error('   Status:', response.status);
            console.error('   Body:', JSON.stringify(jsonBody, null, 2));
            
            return {
                statusCode: response.status,
                headers: corsHeaders,
                body: JSON.stringify({
                    error: jsonBody?.message || jsonBody?.error || 'Falha ao gerar o PIX.',
                    details: jsonBody
                })
            };
        }

        console.log('✅ Sucesso! PIX gerado.');
        console.log('📦 Resposta completa da API:');
        console.log(JSON.stringify(jsonBody, null, 2));

        return {
            statusCode: 200,
            headers: corsHeaders,
            body: JSON.stringify(jsonBody)
        };
    } catch (error) {
        console.error('Erro ao gerar PIX na Asset Pagamentos:', error);

        return {
            statusCode: 502,
            headers: corsHeaders,
            body: JSON.stringify({ error: 'Não foi possível conectar à Asset Pagamentos.' })
        };
    }
};

function buildPixPayload(amount, payload, companyId) {
    // A API Asset espera valores em CENTAVOS (inteiros)
    // Exemplo: R$ 30,00 = 3000 centavos
    const amountInCents = Math.round(amount * 100);
    
    console.log('💰 Conversão de valor:');
    console.log('   Valor em reais:', amount);
    console.log('   Valor em centavos:', amountInCents);
    
    const metadata = Object.assign(
        {
            source: 'site_refugio_tia_re',
            environment: process.env.NODE_ENV || 'production',
            page: payload.page || '',
            generated_at: new Date().toISOString()
        },
        payload.metadata || {}
    );

    const items = Array.isArray(payload.items) && payload.items.length
        ? payload.items.map(item => ({
            ...item,
            amount: Math.round((item.amount || 0) * 100)
        }))
        : [
            {
                name: payload.itemName || 'Doação Refúgio da Tia Rê',
                quantity: 1,
                amount: amountInCents
            }
        ];

    const pixExpirationMinutes = Number(
        payload.pix?.expirationMinutes ||
        process.env.PIX_EXPIRATION_MINUTES ||
        30
    );

    const basePayload = {
        paymentMethod: 'PIX',
        currency: payload.currency || 'BRL',
        description: payload.description || 'Doação Refúgio da Tia Rê',
        amount: amountInCents,
        metadata,
        items,
        pix: {
            expiresIn: Math.max(60, pixExpirationMinutes * 60)
        }
    };

    if (payload.customerId || process.env.ASSET_DEFAULT_CUSTOMER_ID) {
        basePayload.customerId = payload.customerId || process.env.ASSET_DEFAULT_CUSTOMER_ID;
    } else {
        basePayload.customer = Object.assign(
            buildDefaultCustomer(companyId),
            sanitizeObject(payload.customer)
        );
    }

    basePayload.shipping = Object.assign(
        buildDefaultShipping(),
        sanitizeObject(payload.shipping)
    );

    return basePayload;
}

function sanitizeObject(value) {
    return value && typeof value === 'object' ? value : {};
}

function buildDefaultCustomer(companyId) {
    return {
        name: process.env.ASSET_CUSTOMER_NAME || 'Doação Online',
        email: process.env.ASSET_CUSTOMER_EMAIL || 'contato@refugiotiare.com',
        phone: process.env.ASSET_CUSTOMER_PHONE || '+5511952111722',
        documentType: process.env.ASSET_CUSTOMER_DOCUMENT_TYPE || 'CPF',
        taxId: process.env.ASSET_CUSTOMER_TAX_ID || '00000000000',
        zipCode: process.env.ASSET_CUSTOMER_ZIP || '08633340',
        city: process.env.ASSET_CUSTOMER_CITY || 'Suzano',
        state: process.env.ASSET_CUSTOMER_STATE || 'SP',
        neighborhood: process.env.ASSET_CUSTOMER_DISTRICT || 'Estância Piratininga',
        street: process.env.ASSET_CUSTOMER_STREET || 'Estrada Piratininga',
        streetNumber: process.env.ASSET_CUSTOMER_NUMBER || '1050',
        complement: process.env.ASSET_CUSTOMER_COMPLEMENT || ''
    };
}

function buildDefaultShipping() {
    return {
        address: {
            street: process.env.ASSET_SHIPPING_STREET || 'Estrada Piratininga',
            number: process.env.ASSET_SHIPPING_NUMBER || '1050',
            district: process.env.ASSET_SHIPPING_DISTRICT || 'Estância Piratininga',
            city: process.env.ASSET_SHIPPING_CITY || 'Suzano',
            state: process.env.ASSET_SHIPPING_STATE || 'SP',
            country: process.env.ASSET_SHIPPING_COUNTRY || 'BR',
            zipCode: process.env.ASSET_SHIPPING_ZIP || '08633340'
        }
    };
}

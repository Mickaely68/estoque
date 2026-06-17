// ==========================================
// 1. Função simulada: Verificar Estoque
// ==========================================
function verificarEstoque(produtoId) {
    return new Promise((resolve, reject) => {
        // Simula o tempo de resposta de 1 segundo (1000ms)
        setTimeout(() => {
            if (produtoId > 0) {
                resolve(`Sucesso: Produto ${produtoId} está disponível em estoque.`);
            } else {
                reject("Erro: Falta de estoque para o produto informado.");
            }
        }, 1000);
    });
}

// ==========================================
// 2. Função simulada: Processar Pagamento
// ==========================================
function processarPagamento(valor) {
    return new Promise((resolve, reject) => {
        // Simula o tempo de resposta de 1,5 segundos (1500ms)
        setTimeout(() => {
            if (valor > 0) {
                resolve(`Status: Pago. O valor de R$ ${valor.toFixed(2)} foi processado com sucesso.`);
            } else {
                reject("Erro: Saldo insuficiente ou valor inválido.");
            }
        }, 1500);
    });
}

async function finalizarCompra(produtoId, valorTotal) {
    console.log("Iniciando o processo de checkout assíncrono...");
    
    try {
        // Passo 1: Tenta verificar o estoque (espera a Promise resolver)
        const resultadoEstoque = await verificarEstoque(produtoId);
        console.log(resultadoEstoque);

        // Passo 2: Logo em seguida, tenta processar o pagamento sequencialmente
        const resultadoPagamento = await processarPagamento(valorTotal);
        console.log(resultadoPagamento);

        console.log("--- Compra finalizada com sucesso! ---");

    } catch (erro) {
        // Bloco catch: captura qualquer erro das etapas anteriores e exibe mensagem amigável
        console.error("\n[ALERTA DE SISTEMA]");
        console.error("Ops! Não foi possível concluir a sua operação.");
        console.error(`Motivo: ${erro}`);
        console.error("Por favor, tente novamente mais tarde.\n");
    }
}

console.log("--- TESTE 1: CASO DE SUCESSO ---");
finalizarCompra(12, 150.50);

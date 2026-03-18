// função de salvar 
function salvarNoHistorico(ms) {
    let historico = JSON.parse(localStorage.getItem('relatorio_ping') || '[]');
    
    const novoDado = {
        horario: new Date().toLocaleTimeString(),
        data: new Date().toLocaleDateString(),
        latencia: ms,
        status: ms < document.getElementById('limit-ms').value ? "Normal" : "Oscilação"
    };

    historico.push(novoDado);
    if (historico.length > 100) historico.shift();
    localStorage.setItem('relatorio_ping', JSON.stringify(historico));
}

// função principal de teste
async function testarPing() {
    // lógica de pegar o tempo inicial
    
    try {
        // lógica do fetch
        const ms = Math.round(performance.now() - start);

        // ATUALIZA A TELA
        document.getElementById('ping-txt').innerText = ms + " ms";

        // ENVIA PARA O GRÁFICO 
        atualizarGrafico(ms); 

        // ENVIA PARA O RELATÓRIO
        salvarNoHistorico(ms); 

    } catch (e) {
        console.log("Erro no teste");
    }
}
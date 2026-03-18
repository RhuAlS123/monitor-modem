let chart;
let dadosPing = [];
let etiquetas = [];
let jaEnviouAlerta = false;

function iniciarGrafico() {
    const ctx = document.getElementById('meuGrafico').getContext('2d');
    chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: etiquetas,
            datasets: [{
                label: 'Latência (ms)',
                data: dadosPing,
                borderColor: '#00ff00',
                tension: 0.4
            }]
        }
    });
}

async function testarPing() {
    // Pegando os valores do HTML
    let url = document.getElementById('url-target').value;
    const limit = document.getElementById('limit-ms').value;

    // Se o campo estiver vazio, não faz nada
    if (!url) return;

    // Ajuste 1: Garante que a URL tenha http:// para o fetch não dar erro
    if (!url.startsWith('http')) {
        url = 'http://' + url;
    }

    const start = performance.now();
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    try {
        // Ajuste 2: O fetch agora usa a URL que o cliente digitou
        await fetch(url, { 
            mode: 'no-cors', 
            cache: 'no-cache', 
            signal: controller.signal 
        });

        clearTimeout(timeoutId); // Limpa o cronômetro de 5 segundos
        const end = performance.now();
        const ms = Math.round(end - start);

        // Atualiza a interface
        document.getElementById('ping-txt').innerText = ms + " ms";
        document.getElementById('status-icon').innerText = ms < limit ? "✅" : "🚨";
        document.getElementById('status-icon').title = "Online!!";

        // Atualiza Gráfico
        if(dadosPing.length > 20) { 
            dadosPing.shift(); 
            etiquetas.shift(); 
        }
        dadosPing.push(ms);
        etiquetas.push(new Date().toLocaleTimeString());
        chart.update();

        // AJUSTE 3: Alerta de Volta (Só envia se estava Offline antes)
        if (jaEnviouAlerta) {
            fetch('/alerta-volta', { method: 'POST' });
            jaEnviouAlerta = false; // Reseta a trava
            console.log("Sistema avisou que a internet voltou!");
        }

    } catch (e) {
        console.log("Erro no teste: Destino inacessível ou Timeout");

        // AJUSTE 4: Alerta de Queda (Só envia UMA vez por queda)
        if (!jaEnviouAlerta) {
            fetch('/alerta-queda', { method: 'POST' });
            jaEnviouAlerta = true; // Trava o envio para não inundar o Telegram
            console.log("Sistema avisou que a internet caiu!");
        }

        // Interface em caso de erro
        document.getElementById('ping-txt').innerText = "--- ms";
        document.getElementById('status-icon').innerText = "❌";
        document.getElementById('status-icon').title = "Offline/Inacessível";
    }
}

iniciarGrafico();
setInterval(testarPing, 30000);
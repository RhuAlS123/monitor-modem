# Monitor de Modem

Painel web que acompanha a latência da conexão em tempo real e avisa pelo **Telegram** quando o modem cai e quando volta.

## Funcionalidades

- Gráfico de latência (ms) ao vivo, com limite de alerta configurável
- Página de relatório com o histórico das medições
- Alerta no Telegram quando a conexão cai e quando é restabelecida

## Tecnologias

- Python + Flask
- JavaScript + Chart.js
- API de bots do Telegram

## Como rodar

```bash
git clone https://github.com/RhuAlS123/monitor-modem.git
cd monitor-modem
python -m venv venv
venv\Scripts\activate        # Windows  (Linux/Mac: source venv/bin/activate)
pip install -r requirements.txt
```

Copie `.env.example` para `.env` e preencha:

| Variável | O que é |
|---|---|
| `TELEGRAM_TOKEN` | Token do bot, gerado no [@BotFather](https://t.me/BotFather) |
| `TELEGRAM_CHAT_ID` | ID do chat que vai receber os alertas |

Depois:

```bash
python main.py
```

Acesse `http://localhost:5000`.

## Estrutura

```
monitor-modem/
├── main.py          # cria o app Flask
├── views.py         # rotas e envio dos alertas
├── templates/       # páginas (início, configuração, relatório)
└── static/          # CSS e JS do monitor
```

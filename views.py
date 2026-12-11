import os

from flask import render_template
from main import app
import requests

# funcao enviar mensagem telegram
def enviar_telegram(mensagem):
   token = os.getenv("TELEGRAM_TOKEN")
   chat_id = os.getenv("TELEGRAM_CHAT_ID")
   if not token or not chat_id:
      print("TELEGRAM_TOKEN/TELEGRAM_CHAT_ID não configurados; alerta não enviado.")
      return
   url = f"https://api.telegram.org/bot{token}/sendMessage"
   requests.get(url, params={"chat_id": chat_id, "text": mensagem}, timeout=5)


@app.route ("/", methods=["GET"])
def homepage():
    return render_template("homepage.html")

@app.route("/config")
def config():
   return render_template("config.html")

@app.route("/relatorio")
def rela():
   return render_template("relatorio.html")



@app.route("/alerta-queda", methods = ['POST'])
def alerta_caiu():
   enviar_telegram("⚠️ Atenção: O monitor detectou que o modem está Offline!")
   return {"status":"Alerta enviado"}, 200


@app.route("/alerta-volta", methods = ['POST'])
def alerta_voltou():
   enviar_telegram("✅ Atenção: O monitor detectou que o modem voltou o normal!")
   return {"status":"Alerta enviado"}, 200
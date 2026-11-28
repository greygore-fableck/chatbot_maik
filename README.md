# maikmitAI.de

Persönliches Projektportfolio mit einer Flask-Startseite. Das eigenständige Quiz „Wumpi will wachsen“ ist unter `/quiz/` erreichbar.

## Lokal starten

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
./start.sh
```

Die Startseite ist standardmäßig unter http://127.0.0.1:3000 erreichbar. Mit `./status.sh`, `./stop.sh` und `./restart.sh` lässt sich der Flask-Dienst prüfen, beenden und neu starten. Das Anwendungslog liegt in `/tmp/chatbot-flask.log`.

## Konfiguration

Flask liest die Umgebungsvariablen `PORT` (alternativ `FLASK_PORT`), `FLASK_DEBUG`, `ENFORCE_HTTPS` und `CANONICAL_HOST`. Beispiele stehen in `.env.example`. Der Health-Check liegt unter `/health`. Hinweise zum bisherigen Railway-Setup stehen in [DEPLOY.md](DEPLOY.md).

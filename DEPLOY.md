# Deployment auf Railway

Das Portfolio benötigt den Flask-Dienst mit `requirements.txt`. Falls als Installationsdatei `requirements-flask.txt` eingestellt ist, verweist sie auf dieselben Anforderungen.

Als bestehender Startbefehl funktioniert weiterhin:

```sh
CHATBOT_SERVICE=flask ./run_chatbot.sh
```

Für Gunicorn lautet der Startbefehl `gunicorn --bind "0.0.0.0:$PORT" wsgi:app`. Der Health-Check bleibt unter `/health`.

Für die bestehende Domain verwendet Flask `CANONICAL_HOST=www.maikmitai.de` und `ENFORCE_HTTPS=1`.

## Bisherige Chatbot-Dienste abschalten

Die beiden separaten Railway-Dienste **Rasa Server** und **Rasa Actions** können nach der Umstellung im Railway-Projekt deaktiviert werden. Die Flask-Website und ihre Domain-Zuordnung weiterbetreiben. Die Chatbot-Variablen `RASA_URL`, `RASA_MODEL_PATH` und `RASA_ACTION_ENDPOINT` sowie gegebenenfalls weitere `RASA_*`-Variablen werden nicht mehr benötigt.

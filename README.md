# Deutsch Schreibtrainer

Eine statische Web-App für tägliche deutsche Schreibpraxis auf B1–B2-Niveau.

## Funktionen
- großer Themenpool für B1 und B2
- tägliches Thema
- Wortschatzvorschläge
- Wort-, Satz- und Wortschatzzähler
- Streak und Mini-Kalender
- Korrektur über LanguageTool oder KI
- Netlify Function für sichere KI-Anbindung

## GitHub + Netlify
1. Dieses Projekt in ein neues GitHub-Repository hochladen.
2. Repository mit Netlify verbinden.
3. In Netlify unter **Site configuration > Environment variables** setzen:
   - `OPENAI_API_KEY`
   - optional: `OPENAI_MODEL`
4. Deploy starten.

## Empfohlener Repository-Name
- `deutsch-schreibtrainer`
- `german-writing-trainer`

## Hinweise
- Für die KI-Korrektur wird standardmäßig die Netlify Function `/.netlify/functions/proofread` verwendet.
- Ohne `OPENAI_API_KEY` funktioniert weiterhin LanguageTool.

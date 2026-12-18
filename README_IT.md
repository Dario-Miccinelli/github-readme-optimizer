# GitHub README Optimizer

[English](README.md) · [Istruzioni della skill](SKILL.md) · [Licenza MIT](LICENSE)

![Montagne e tramonto con onde turchesi](assets/horizon.svg)

Crea o aggiorna il README del tuo profilo GitHub partendo da appunti, CV o LinkedIn. Puoi scegliere lingua, pubblico e stile, dal semplice Markdown a un terminale animato.

## Provala

> Usa $github-readme-optimizer per il mio profilo in inglese. Voglio parlare ai recruiter. Uso Kotlin ogni giorno, conosco Python e sto automatizzando le attività ripetitive dei rilasci. Metti questa priorità prima dello stack. Nel tempo libero faccio arrampicata. Niente progetti. Mostrami solo l’anteprima.

Se LinkedIn richiede l’accesso, puoi incollare il testo o fornire un’esportazione. Puoi saltare le domande facoltative.

## Come funziona

- **Revisione** — spiega cosa migliorare e lascia i file invariati.
- **Bozza** — prepara README, eventuali immagini e un’anteprima completa se il sistema permette di visualizzarla.
- **Pubblicazione** — su richiesta esplicita, verifica account e destinazione, invia le modifiche autorizzate e controlla i file remoti.

Un corso passato non dimostra che stai ancora studiando quella tecnologia. Sei tu a indicare le competenze quotidiane, quelle che conosci e gli eventuali progetti da mostrare. Una richiesta di anteprima non autorizza il push.

## Installazione

Puoi chiedere al tuo agente di installare la skill da [questo repository](https://github.com/Dario-Miccinelli/github-readme-optimizer) dopo aver controllato SKILL.md e le risorse collegate, preservando eventuali personalizzazioni.

Per installarla manualmente in Codex usa una destinazione libera. Se hai configurato CODEX_HOME, usa la sua cartella skills.

**macOS o Linux**

```sh
git clone https://github.com/Dario-Miccinelli/github-readme-optimizer.git "${CODEX_HOME:-$HOME/.codex}/skills/github-readme-optimizer"
```

**Windows PowerShell**

```powershell
git clone https://github.com/Dario-Miccinelli/github-readme-optimizer.git "$HOME/.codex/skills/github-readme-optimizer"
```

Apri una nuova conversazione e richiama `$github-readme-optimizer`. Per altri agenti compatibili con [Agent Skills](https://agentskills.io/) copia la cartella nella directory supportata, con SKILL.md al primo livello.

## Requisiti e controlli locali

Per scrivere bastano un agente compatibile e i tuoi appunti. La lettura dei link, il rendering e il push dipendono dagli strumenti disponibili. Per pubblicare serve l’accesso in scrittura. Non inviare credenziali in chat e tieni le bozze personali fuori dalla skill.

Lo [script facoltativo](scripts/check_profile.py) usa Python 3.9 o successivo senza dipendenze esterne. Esegui i comandi dalla cartella della skill. Su Windows puoi usare `py -3` al posto di `python3`.

```sh
python3 scripts/check_profile.py .
python3 scripts/check_profile.py ../bozza --zip ../anteprima.zip
python3 scripts/check_profile.py ../finale --compare ../anteprima.zip
python3 -B -m unittest discover -s tests -v
```

Lo ZIP include README.md e le immagini locali individuate nei tag img e nella sintassi Markdown semplice. Per includere una licenza aggiungi `--notice assets/LICENSE.txt` sia alla creazione sia al confronto. Puoi ripetere l’opzione. Il confronto verifica i file byte per byte. Controlla separatamente immagini remote, riferimenti complessi, allegati, licenze, animazioni e dati personali. Lo script non renderizza il profilo e non pubblica nulla.

## Come contribuire

Consulta le guide alla [scrittura](references/writing.md) e alla [pubblicazione](references/delivery.md). Usa dati fittizi nei test. Esegui i [casi di comportamento](tests/routing_cases.json) in conversazioni separate con un repository simulato. I test automatici verificano i file e lo script, senza valutare la qualità del testo o il comportamento dell’agente.

# GitHub README Optimizer

[English](README.md) · [Istruzioni della skill](SKILL.md) · [Licenza MIT](LICENSE)

Crea il README del tuo profilo GitHub a partire da LinkedIn, da un CV o da qualche appunto. Scegli lo stile e guarda l’anteprima prima di pubblicare.

## Installa la skill con il tuo agente

**Copia questo messaggio nella chat di Codex o di un agente compatibile con [Agent Skills](https://agentskills.io/).** Non servono Python o comandi da terminale per installarla.

```text
Installa la skill github-readme-optimizer per il mio utente da
https://github.com/Dario-Miccinelli/github-readme-optimizer

Controlla SKILL.md e i file collegati prima di installarla.
Usa la cartella delle skill supportata dal tuo ambiente e conserva
eventuali personalizzazioni. Verifica che la skill sia disponibile
e spiegami come avviarla. Non modificare il mio profilo GitHub.
```

## Il mio profilo GitHub

Ho usato questa skill per creare il mio profilo. Ho messo in primo piano l’AI e l’automazione perché è quello su cui mi sto concentrando in questo periodo. Nel terminale animato ho scelto il comando `dotnet build` perché lavoro ogni giorno con C# e .NET.

![Il mio README GitHub con il terminale animato sullo skyline di Aarhus e C# e .NET in evidenza tra gli strumenti che uso ogni giorno](examples/profile-preview.gif)

[Guarda il mio profilo su GitHub](https://github.com/Dario-Miccinelli) · [Apri la GIF a grandezza naturale](examples/profile-preview.gif)

## Crea il tuo profilo

Dopo l’installazione apri una nuova chat in Codex e prova questo messaggio.

```text
Usa $github-readme-optimizer per creare il mio README GitHub in inglese.
Voglio parlare ai recruiter. Chiedimi quali strumenti uso ogni giorno,
a cosa sto lavorando e cosa mi piace fare nel tempo libero.
Crea un banner animato in stile cyberpunk e mostrami l’anteprima
completa. Aspetta il mio via libera prima di pubblicare.
```

Puoi scegliere anche uno stile minimal o illustrato. Se LinkedIn richiede l’accesso, puoi incollare il testo o fornire un’esportazione. Puoi saltare le domande facoltative.

## Come funziona

- **Revisione** — spiega cosa migliorare e lascia i file invariati.
- **Bozza** — prepara README, eventuali immagini e un’anteprima completa se il sistema permette di visualizzarla.
- **Pubblicazione** — su richiesta esplicita, verifica account e destinazione, invia le modifiche autorizzate e controlla i file remoti.

Un corso passato non dimostra che stai ancora studiando quella tecnologia. Sei tu a indicare le competenze quotidiane, quelle che conosci e gli eventuali progetti da mostrare. Una richiesta di anteprima non autorizza il push.

La lettura dei link, il rendering e il push dipendono dagli strumenti dell’agente. La pubblicazione richiede accesso in scrittura. Non inviare credenziali in chat.

<details>
<summary>Installazione manuale alternativa per Codex</summary>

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

</details>

## Risorse

[Guida alla scrittura](references/writing.md) · [Controlli facoltativi per sviluppatori](CONTRIBUTING.md) · [Licenza delle icone Devicon](examples/Devicon-LICENSE.txt)

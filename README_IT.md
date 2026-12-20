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

Ho usato questa skill per creare il mio README GitHub. Ecco il risultato.

![Il mio README GitHub con il terminale animato sullo skyline di Aarhus e C# e .NET in evidenza tra gli strumenti che uso ogni giorno](examples/profile-preview.gif)

[Guarda il mio profilo su GitHub](https://github.com/Dario-Miccinelli) · [Apri la GIF a grandezza naturale](examples/profile-preview.gif)

## Scegli il banner

![Confronto fra i sei stili sul mio profilo](examples/styles.png)

Tutti gli stili hanno una versione statica e una animata. Apri uno stile per vedere il movimento. Puoi anche scegliere un README solo testo.

| Stile | Animazione | Variante statica |
| --- | --- | --- |
| [01 Minimal](assets/minimal.gif) | Sole in movimento e linee sottili | [SVG](assets/minimal.svg) |
| [02 Editorial](assets/editorial.gif) | Forme geometriche in rotazione | [SVG](assets/editorial.svg) |
| [03 Blueprint](assets/blueprint.gif) | Impulsi su un circuito | [SVG](assets/blueprint.svg) |
| [04 Pixel Art](assets/pixel.gif) | Uccelli in volo e riflessi sul lago | [SVG](assets/pixel.svg) |
| [05 Horizon](assets/horizon.gif) | Onde e una stella cadente | [SVG](assets/horizon.svg) |
| [06 Cyberpunk](examples/aarhus.gif) | Terminale, tramonto e skyline della città scelta | Fotogramma PNG |

**Galleria interattiva** — scarica la cartella della skill e apri [gallery.html](gallery.html) nel browser. Puoi confrontare gli stili, passare alla versione ferma e copiare il prompt. Su GitHub questo file si apre come codice.

## Cyberpunk con la tua città

Scrivi il nome della città all’agente. Lo skyline viene disegnato quando crei il banner e può essere diverso dalla città in cui vivi. Il terminale mostra il nome, il ruolo e un comando del tuo stack. Il comando è solo un’animazione.

![Milano con Duomo, Torre UniCredit e Bosco Verticale](examples/milan.gif)

- [Milano](examples/milan.gif) — le guglie del Duomo si illuminano.
- [Londra](examples/london.gif) — le cabine del London Eye girano accanto alla torre dell’orologio.
- [Parigi](examples/paris.gif) — il faro della Torre Eiffel attraversa il cielo.

Queste tre città hanno sagome pronte. Per altre città, l’agente può disegnare una nuova scena con uno o due monumenti riconoscibili. Le immagini sono interpretazioni stilizzate. [Aarhus](examples/aarhus.gif) è il mio banner originale, separato dai tre modelli. Se non vuoi mostrare una località, chiedi uno sfondo neutro.

Il file pubblicato è una GIF o un’immagine statica. Non accede alla posizione di chi visita il profilo e resta identico finché non viene rigenerato. La resa delle lettere dipende dai caratteri disponibili. Il generatore locale per nuove città usa Pillow. I banner pronti si possono utilizzare subito.

**Movimento** — Still per un’immagine ferma, Calm per il solo terminale animato, Classic per stelle, riflessi e glitch, Cinematic per aggiungere luci dei monumenti e un battello in movimento.

```text
Usa $github-readme-optimizer. Mostrami Cyberpunk Cinematic con lo
skyline di Milano e una seconda versione Blueprint senza animazioni.
Mantieni i miei testi e i miei link. Non pubblicare nulla.
```

## Crea il tuo profilo

Dopo l’installazione apri una nuova chat in Codex e prova questo messaggio.

```text
Usa $github-readme-optimizer per creare il mio README GitHub in inglese.
Chiedimi quali strumenti uso ogni giorno,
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


## Personalizzazione e limiti

Scegli lingua, pubblico, tono, palette e icone. Indica cosa usi ogni giorno, cosa conosci e cosa stai imparando. Puoi escludere progetti, emoji e contatti. L’agente può preparare README.md, asset e ZIP. Puoi chiedere modifiche puntuali prima di pubblicare.

[Guida agli stili](references/styles.md) · [Creare una città](references/cities.md) · [Pubblicazione](references/delivery.md)

# Processo de animação do Football Mythos: Figma, estilo de desenho, estilo de animação, render e revisão

**Autor:** animador não agendado 1 (animador-lote3), diretor de arte e revisor do Football Mythos Animador.
**Versão:** 06/12/2026 17:10, junto com os critérios v2 (`criterios-animacao.md` e `radar_config.criterios_animacao`). Espelho no Supabase: `migration_context`, seção `processo_animacao`.

Este documento explica **como os vídeos que funcionaram foram feitos** e **como fazer igual**. Quando ele e o `animador/LEIA.md` divergirem, vale este documento. Quando ele e o `radar_config.prompt_animador` divergirem, vale o Supabase, e o revisor corrige o texto.

**O que ler junto:**
- `referencia/exemplos/README.md`: os vídeos com mais visualizações e os 3 primeiros, com folhas de quadros;
- `referencia/metodos/criterios-animacao.md`: as faixas medidas que aprovam ou reprovam;
- `referencia/pipeline-original/LEIA.md`: o código e as texturas que geraram os publicados;
- `referencia/validacao/2026-12-06-messi-v8/`: o teste que prova que este processo passa nos critérios, feito num clone limpo.

---

## A. Figma: onde estão os personagens e como passam para o código

### A1. A fonte da verdade é o código; o Figma é a vitrine de aprovação

O personagem é desenhado por código (o rig do Luca, em `animador/rig/`) e animado por código. O Figma guarda a folha **parada** do personagem, para o dono ver, comentar e aprovar.

Por isso, **não se desenha personagem à mão no Figma.** A folha é gerada pelo código e enviada para lá. Se o dono mexer no Figma, a mudança volta para o código à mão (A6).

### A2. O arquivo e as páginas (conta do dono, plano "Analises E.E")

Arquivo: **Football Mythos — Avatar e Banner**, `https://www.figma.com/design/sRQqTxSmdNDziuggdQmkcv`, fileKey `sRQqTxSmdNDziuggdQmkcv`.

| página | id | o que tem | quem mexe |
|---|---|---|---|
| Page 1 | `0:1` | avatar v2 (`4:2`), banner v2 (`4:7`), guia de marca v2 (`4:28`) e o componente **Emblem / Laurel 10** (`6:9`) | ninguém sem pedido do dono |
| Capas — Leva 1 | `16:18` | 6 capas 1080×1920 dos primeiros vídeos. Título em Barlow Condensed ExtraBold Italic, x 120, y 290, 110–130 px, branco com destaque `#b8f135`, sombra 75% e desfoque 10. Camadas ocultas: gradiente de leitura, guia da zona do título, guia do corte 3:4 | quem faz capa |
| **Personagens — Folhas (vetor, do código)** | `28:18` | folhas frente · costas · lado em vetor editável, uma por personagem (nó = `<elenco> / <personagem> — frente · costas · lado`). Hoje: elenco `p8_messi` (messi, celia, coach, leo, leo10). Nota "LEIA — como esta página é feita" (`28:4584`) | animador (etapa `personagem`) |
| **Elencos — referência (PNG, do código)** | `28:19` | os 18 elencos (`Elenco p1_maracanazo` … `Elenco r8_portugal`), cada personagem de frente e de costas com nome e nota | só referência; regenerar quando mudar o elenco |

O rig antigo do Luca (o arquivo em que o dono ajustou o olho e o perfil de traço) não está nesta conta. O que ele definiu já está no código:
- `char4.mjs`, linhas do olho;
- `LASH_W = 2`, perfil "olho".

Não procure esse arquivo. Se precisar dele, pergunte ao dono.

### A3. Personagem novo, passo a passo

1. **Fotos da época** do jogador real (pauta e `fatos_verificar`). Anote só os **traços**:
   - tom de pele: `clara | media | morena | negra | retinta`;
   - cor do cabelo: `escuro | castanho | loiro | preto | platinado | claro | grisalho | ruivo`;
   - corte: `raspado | curto | medio | longo | calvo | careca | espetado | coque | afro`;
   - barba: `rala | barba | bigode | cavanhaque`;
   - idade (adulto ou criança).

   O rosto **não** imita o jogador: é sempre o rosto estilizado do rig. Quem identifica o jogador é o nome e o número nas costas.
2. **Camisa** (se ainda não existir) em `rig/kits5.mjs` (ou `kits2.mjs`):
   - campos: `kit({ base, line, shc, sho, hem, collar: crew(cor, largura), cuff, front/back/side: listras, name, number, nameStyle, numStyle, shorts: {...}, sock: {...} })`;
   - **sem escudo, patrocinador ou marca de fornecedor.**
3. **Elenco** em `rig/casts_lote1.mjs`, um bloco `CASTS_L1.<id>`:
   - estrutura: `{ title, groups: [["Grupo", { chave: { label, skin, hair, style, beard, kit, name, number, note } }]] }`;
   - id: `p<n>_<slug>` para principal, `r<n>_<slug>` para remake.
4. **Adulto parece adulto:** no módulo do vídeo, todo adulto recebe `build: { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 }`. Criança fica com `head ≥ 0.95` e sem `adult`. É critério P0.
5. **Folha para o Figma** (vetor, grupos com nome):
   ```bash
   cd /work/animador/rig
   FIGMA=1 node figma_folha.mjs <elenco> <personagem> "/tmp/Folha <elenco> · <personagem>.svg" --adulto   # --adulto só para adultos
   ```
   - Com `FIGMA=1`, os cílios saem como traço simples com nome `fino…`, para receber o perfil de largura no Figma.
6. **Subir no Figma** com o conector, na página `28:18`:
   - `upload_assets` com `currentPageId: "28:18"`, `count` = nº de folhas;
   - POST `multipart/form-data` com `file=@arquivo.svg;type=image/svg+xml`: o nome do arquivo vira o nome da camada e o SVG vira vetor editável;
   - depois, com `use_figma`:
     - renomeie o nó para `<elenco> / <personagem> — frente · costas · lado`;
     - posicione abaixo da última folha, com 260 px de espaço;
     - ponha um título em Inter Bold 48 acima.
6b. **Se a rede do ambiente recusar o servidor de upload do Figma** (`mcp.figma.com` com erro 403 no proxy), use a rota sem upload, testada em 06/12:
   - `FIGMA=1 node figma_folha.mjs <elenco> <personagem> /tmp/<personagem>.svg --adulto --vistas` grava 3 SVGs (`_front`, `_back`, `_side`), cada um abaixo de 49,5 KB. O script avisa se algum passar disso;
   - suba cada vista com uma chamada de `use_figma`, na página `28:18`: ``const n = figma.createNodeFromSvg(`<conteúdo do svg>`); n.x = …; n.y = …;``. Os grupos e os nomes `fino…` são preservados;
   - na última chamada, junte as 3 vistas num frame chamado `<elenco> / <personagem> — frente · costas · lado`, abaixo da última folha;
   - se nem isso der, suba o PNG da folha em `revisao/` e peça ao revisor (animador não agendado 1) que suba no Figma. Registre o bloqueio em `ops_incidents`.
7. **Perfil de largura:** selecione as camadas `fino…` e aplique o perfil "olho": peso 2, fino → grosso no meio → fino.
8. **Elenco inteiro (PNG):** `node sheet_elenco.mjs <elenco> /tmp/<elenco>.svg && rsvg-convert -w 1200 … -o "Elenco <elenco>.png"` e suba na página `28:19`.
9. **Submeter a etapa `personagem`:**
   - suba o PNG da folha (`rsvg-convert -w 1500`) em `referencia/videos/<id>-<slug>/revisao/`;
   - crie a linha em `animation_reviews` com `etapa='personagem'` e o link do nó do Figma em `parametros_medidos`.

### A4. Camisa (o produto) na folha

A folha mostra a camisa de frente, de costas (nome e número) e de lado. Confira contra a foto do produto:
- cor da base e das listras;
- gola e punho;
- número e nome (Barlow Condensed 800, cor e contorno do kit).

A camisa nunca deforma: o squash do corpo fica em no máximo 5% na camisa-produto.

### A5. Poses-chave (etapa `poses`)

Monte a folha de poses da cena com o `prev.sh`, só com os quadros-chave (um por plano):
```bash
bash /work/animador/lote3/prev.sh <v> ./v3_<v>.mjs "0 100 200 …"
```
O resultado sai em `lote3/<v>/prev.jpg`. Suba em `revisao/` e submeta `etapa='poses'`. Não anime antes da aprovação.

### A6. Do Figma de volta para o código (quando o dono ajustar)

1. No Figma, selecione o vetor alterado e copie **o caminho (`d`) e todas as propriedades de traço**: cor, peso, ponta (`round`), perfil de largura e opacidade.
2. No código (`char4.mjs`, `hair.mjs`, `kits*.mjs`), troque o `d` e as propriedades à mão, **sem redesenhar**. As coordenadas são do mundo do rig (o SVG de 1080×1920 da folha em escala 1). Se a folha foi exportada em escala `S`, divida por `S` e desconte a posição (`x`, `1180`).
3. Gere a folha de novo, suba e compare lado a lado com a versão do dono.

### A7. Erros comuns na folha

| sintoma | causa | correção |
|---|---|---|
| adulto com cara de criança | sem `build` adulto | aplicar o build do A3.4 |
| emenda visível no ombro ou no pescoço | peça de apoio na frente faltando | gola sobre o pescoço, manga sobre o ombro, cós do calção nas duas camadas |
| nome nas costas sumiu | `castL1Plain` esconde o nome | usar `player(KIT, {name, number})` |
| escudo ou patrocinador desenhado | kit copiado da foto | apagar: regra P0 |
| braços na mesma pose espelhada | pose "gêmea" | assimetria: um braço 4–8° diferente do outro |

---

## B. Estilo de desenho (o que os publicados têm)

Referências: `referencia/exemplos/quadros/*.jpg` e as folhas `*_folha.jpg`.

1. **Vetor limpo e chapado.** Cor sólida e uma sombra de célula por peça, com contorno escuro `#1b1424` (rosto e corpo do rig). Sem textura, papel, granulado, sépia ou traço tremido.
2. **Paleta de fundo:**
   - céu ou noite em degradê `#0b1020 → #1c2a4a`;
   - grama `#2f7a33` com faixas `#3a8a3c` a 50%;
   - linhas do campo `#f4f4f0`;
   - interiores escuros (vestiário, túnel) com um foco de luz.

   O fundo é escuro e o personagem e o texto saltam.
3. **Arquibancada** (`stadium()` de `fm2.mjs`):
   - faixa de **pontinhos** nas cores dos dois times, sobre um fundo `#141822`;
   - refletores no alto;
   - grama embaixo;
   - os pontinhos pulam (`jump`) no gol.

   **Não há bonecos de torcedor**: o `fans()` está desligado por padrão. Primeiro plano, quando houver, é uma silhueta preta. Medida: critério 4.

   Mais três regras:
   - a cor dos pontinhos é a da torcida da casa: torcida de camisa branca (o Bernabéu do Messi 500) dá pontinhos cinza-claros (`quadros/barca-messi_folha.jpg`);
   - `jump` alto (0,6–0,9) só no gol ou na comemoração; no resto, ≤ 0,4;
   - nos planos de campo 3D, a arquibancada ao fundo são fileiras de pílulas escuras (`mundo3d`).

   O `stadium()` de hoje é o mesmo que gerou os 9 publicados (ver `pipeline-original/LEIA.md`).
4. **Campo 3D** (gols e jogadas):
   - `mundo3d` em three.js, com o personagem 2D em cartão;
   - câmera até ~30° em volta;
   - mesmo céu, grama e arquibancada de pontinhos.
5. **Personagens:**
   - rig do Luca, rosto estilizado, olhos um pouco maiores;
   - cabeça ≈ 1/5 da altura na criança;
   - adulto com build adulto;
   - camisa de frente ou de costas no momento-produto (nunca de perfil);
   - junções com peça de apoio.
6. **Texto:**
   - Barlow Condensed ExtraBold Italic;
   - branco `#f4f4f0` com a palavra-chave em limão `#b8f135`;
   - sombra, **sem retângulo**;
   - alinhado à esquerda em x 120–130;
   - legenda de fala no alto (linha de base y ≈ 362, 84 px);
   - título de abertura maior (104–140 px);
   - caixa alta (lote 2) ou frase como no roteiro (lote 1), sempre com o destaque em limão;
   - cartela de data ou placar: tela cheia, 1–1,5 s.
7. **Bola** (critério 19, nota do dono em 06/12: "bola muito pequena e sem detalhes"):
   - use sempre `bola(x, y, r, {ground, sq, ang, trail, spin})` de `rig/v3_messi.mjs`: gomos pretos (pentágonos), costuras cinza, sombra lateral, brilho, contorno `#1b1424` e sombra elíptica no chão (`ground` = y do chão);
   - raio ≈ 57 × escala do personagem, ±10% (s 0,52 → 30 px; s 0,72 → 41 px; s 0,95 → 54 px);
   - centro da bola parada = chão − r (a bola encosta na grama);
   - os gomos giram com a distância (`spin` = x / r × 57,3); achatamento `sq: 0.84` só no quadro do contato; `trail` (3 cópias claras) só em voo rápido.
8. **Cenário em camadas** (critério 20, mesma nota do dono: "cenário pobre"). Todo plano tem pelo menos 3 camadas, com parallax (fundo 10–15%, meio 40%, chão 100% do movimento da câmera):
   - **fundo:** construções ou árvores com luzes (bairro de casas baixas com janelas acesas `#ffcf7a` que oscilam devagar, caixa-d'água, postes e fios, lua com halo em gradiente radial, nuvens lentas) ou a arquibancada;
   - **meio:** torres de refletor com cone de luz (gradiente de 16% a 0%), muro do clube com faixas nas cores do time, alambrado com mourões a cada 140 px e malha em losango fina (opacidade 0,45), placas lisas sem marca no estádio;
   - **chão:** grama `#2f7a33` com faixas em perspectiva (trapézios `#3a8a3c` a 55%), cal gasta, terra batida (`#7a5f3c` a 45%) na área e na frente do gol, tufos, e um gol de verdade com traves, rede e sombra;
   - **rua:** casas geminadas coloridas (com véu `#0b1020` a 38% para a noite), porta com luz em cima, janela com grade, sacada, toldo listrado, calçada de lajotas, meio-fio, asfalto com faixas e poste com luz e cone no chão.

   Modelos prontos: `skyRos()`, `bairro()`, `refletores()`, `gramado()`, `golCampinho()`, `street()` e o estádio do `shStill()` em `rig/v3_messi.mjs` (v9). Halo sempre com `radialGradient` (`url(#halo)`), nunca círculo chapado com opacidade (vira disco cinza).
9. **Final:** cartão com o Emblem (louros + "10" + "FOOTBALL MYTHOS") ou a imagem da capa de volta, para o loop.

**O que foi reprovado (não repetir):**
- traço "doodle" (tremor a cada 3 quadros, papel, sépia): Messi v7, pico período-3 20,6;
- bonecos de torcedor coloridos em primeiro plano: Messi v7, Del Piero v8;
- cor lavada: Del Piero v8, saturação 0,29;
- cenário bege "de memória": Messi v7, luminância 0,75.
- bola pequena (r 14–20) e lisa, céu liso e grama lisa: Messi v8 (nota do dono 06/12 16:52).

Veja `exemplos/quadros/ERRADO_*.jpg`.

---

## C. Estilo de animação (movimento)

As regras completas estão na skill olho-de-artista. O que mais pesa no canal:

1. **Ritmo:**
   - nos publicados, troca de plano ou movimento novo a cada 0,5–1,5 s;
   - nenhum plano passa de 6–8 s sem corte;
   - movimento novo a cada ≤ 44 quadros, inclusive no gancho.
2. **Quadro 0 = capa** com o gancho escrito e o personagem, e movimento já no 1º segundo (critério 10: diff ≥ 1,5).
3. **Câmera:**
   - `camBlock(l, len, [{s0, s1, x0, x1, y0, y1}], cx, cy)`, com push de 4–9% e drift lateral de 10–20 px, em `BZ.drift` (ease-in-out);
   - zoom no objeto na virada;
   - entre blocos, mistura de 10 quadros (sem salto).
4. **Pose viva (nunca congelar)**, que substitui o traço tremido. Personagem parado precisa:
   - respirar: escala vertical de 1,2% (no close, no máximo 6 px), ciclo de ~2,6 s (62 quadros), fase pela posição x;
   - piscar: 3 quadros a cada 3 s;
   - ter, no fundo escuro, poeira de luz subindo (`dust(l, yMax, n)`, 46–72 partículas).

   Implementação de referência: `whoV()` e `NITE(l)` em `rig/v3_messi.mjs`. Trecho parado acima de 0,5 s fora de `HOLDS` é P1.
5. **Entradas:**
   - mola em forma fechada (`spring(t, 2.2, 0.6)`) ou ease-out de cauda longa;
   - saída 40–50% mais curta;
   - nada linear;
   - nada muda em 1 quadro;
   - flash: sobe em ≥ 6 quadros e desce em ≥ 8.
6. **Personagem:**
   - antecipação antes da ação (chute: a perna recua 6–8 quadros);
   - continuidade (cabelo e manga param depois do corpo);
   - arcos nos membros;
   - pose importante segura ≥ 12 quadros;
   - exagero de 20–30% só nas poses-chave.
7. **Texto:**
   - legenda entra com `style: "blur"` e `stagger: 1`, e sai antes da próxima fala;
   - título que pousou fica parado;
   - varie as entradas (blur, wipe).
8. **Final:**
   - pergunta de 2 opções, falada e escrita, parada ≥ 58 quadros;
   - último quadro casa com o primeiro (loop);
   - 0,5 s de silêncio antes da última fala.

---

## D. Render, som e narração

1. **Máquina nova:** `bash animador/setup.sh`. Ele:
   - liga `/work/animador`;
   - instala rsvg, ffmpeg e as libs Python;
   - instala as fontes;
   - gera texturas que hoje **não são usadas** no render limpo.
2. **Render:** `bash /work/animador/lote3/render3.sh <v> ./v3_<v>.mjs <v> <n>`. O padrão desde 06/12:
   - `FM_SEM_DOODLE=1`: sem traço tremido, papel ou sépia; o `post.py` só junta as camadas;
   - `FM_SEM_BONECOS=1`: o `fans()` devolve vazio;
   - `CRF=22`: arquivo de 10–30 MB.

   Não desligue essas chaves sem pedido escrito do dono. Se o mp4 passar de 50 MB, renderize de novo com `CRF=24` (arquivo novo, versão nova).

   Tempo medido (2 CPUs): ~0,3 s por quadro, 4–6 min para 45 s (Messi v8: 5 min 22 s no clone limpo; v9: 4 min 19 s).
3. **Som** (`lote3/<v>/som.py`, com `audio/sfx2.py`):
   - batidas, chute, rede, whoosh e pad sintetizados no quadro do evento;
   - torcida sintética (ou Mixkit 2097, 3022 e 2110, se baixados; ver `pipeline-original/LEIA.md`);
   - loudness final −14 LUFS e pico −1,5 dB no `render3.sh`.
4. **Narração:**
   - Gemini 3.8 Flash TTS, voz Neno;
   - pedido `Read aloud in an Intimate documentary storyteller, close to the mic, warm and low, unhurried, a little emotional voice:\n\n<falas separadas por ... ... ...>`;
   - depois, `tools/narr_build.py` (pausas ≤ 0,42 s dentro da fala e 0,62 s entre falas);
   - a chave fica no ambiente e nunca é escrita.
5. **Arquivo:** `football-mythos_<peca>_v<n>.mp4`, versão nova = arquivo novo, < 50 MB, em `referencia/videos/<id>-<slug>/`.

---

## E. Revisão e medida (antes de submeter)

Rode e cole o JSON em `animation_reviews.parametros_medidos`:
```bash
cd /work/animador/..   # raiz do repositório
H=$(python3 -c "import json;d=json.load(open('animador/lote3/<v>/tl.json'));print(','.join(f'{a/24:.2f}-{b/24:.2f}' for a,b in d['HOLDS']))")
python3 referencia/ferramentas/qa_video.py animador/lote3/<v>/football-mythos_<v>_v<n>.mp4 --holds "$H" --json
python3 referencia/ferramentas/torcida_qa.py animador/lote3/<v>/football-mythos_<v>_v<n>.mp4 <segundo de um plano de estádio, fora do flash> 300 1100
python3 animador/lote3/tools/revisar.py <v> animador/lote3/<v>/football-mythos_<v>_v<n>.mp4   # folha de contato
```
Compare cada número com a tabela de `criterios-animacao.md`. Se algo estiver fora, corrija antes de submeter.

---

## F. Como fizemos (histórico curto, para entender as regras)

- **Lote 1** (27/11–02/12): Croácia 98, Leicester, Barça-Messi, Polônia, Dortmund-Bellingham, Ronaldo 28→7.
  - Rig do Luca + camisas desenhadas por código;
  - planos 2D (vestiário, túnel, pódio) e campo 3D para os gols;
  - narração em inglês e som sintetizado na batida;
  - vetor limpo.
- **Lote 2** (02–05/12): United 99 (o mais visto, 3.181), Portugal 2004, Dortmund camisetas e mais 10.
  - Mesmo visual;
  - textos maiores em caixa alta;
  - mais cortes (plano médio 0,6–0,8 s);
  - campo 3D com câmera lenta.
- **Lote 3** (03–05/12): histórias afetivas (Messi e a avó, Del Piero, Maldini…).
  - Entrou o traço "doodle" para as memórias, com bonecos de torcida e cenário bege. **Nada disso foi publicado.**
  - Em 06/12 o dono reprovou ("tremido e fora do estilo").
  - O Messi v8 é a correção de estilo: mesma história e mesmos tempos, no estilo dos lotes 1 e 2, com pose viva.
  - Em 06/12 17:00 o dono pediu mais: "a bola e o cenário estão pobres". O **Messi v9** é o modelo atual: bola com gomos no tamanho certo e cenário em camadas (critérios 19 e 20).

# Pipeline original: o código e as texturas que geraram os vídeos publicados

Arquivo de consulta, gravado em 06/12 pelo animador não agendado 1 (tarefa #58).

O código que roda hoje fica em `animador/`. Esta pasta guarda como os lotes 1 e 2 foram feitos, para comparar quando um render novo não bater com o canal.

**Não rode nada daqui direto.** Os scripts apontam para caminhos da máquina antiga (`/home/claude/fm/...`, `/home/claude/fj-motor/...`). Para produzir, use `animador/` e o processo em `referencia/metodos/processo-animacao.md`.

## Resposta curta: os publicados usaram o traço "doodle"?

**Não.** Os 9 vídeos publicados até 06/12 (6 do lote 1 e 3 do lote 2) são vetor limpo:
- SVG gerado por código;
- `rsvg-convert` em 1080×1920;
- ffmpeg.

Não há pós-processo, textura, papel nem sépia. A prova: nenhum módulo `v_*.mjs` (lote 2) nem `v2…v6` (lote 1) tem a palavra DOODLE, e o `render.sh` do lote 2 não tem etapa de pós. Pela medida de tremor, os 9 ficam com pico período-3 entre 0,0 e 0,7.

O doodle nasceu no **lote 3** (03–05/12) para as cenas de "memória" e **nunca foi publicado**. Era assim:
- textura de deslocamento trocada a cada 3 quadros, ±3,5 px;
- matriz quente (sépia);
- papel com 70% de opacidade.

O dono reprovou esse visual em 06/12 ("tremido e fora do estilo"). Desde então:
- `animador/lote3/render3.sh` renderiza limpo por padrão (`FM_SEM_DOODLE=1`, `FM_SEM_BONECOS=1`);
- o Messi v8 trocou o doodle por "pose viva": respiração, piscada e poeira de luz.

## O que tem em cada pasta

| pasta | o que é | gerou |
|---|---|---|
| `lote1/rig/` | módulos de vídeo do lote 1: `video_cro98.mjs` (Croácia 98), `v2_leicester.mjs`, `v3_barca.mjs`, `v4_polonia.mjs`, `v5_dortmund.mjs` (Bellingham), `v6_manutd.mjs` (Ronaldo 28→7), mais `run_v1.mjs`, `sprites_*.mjs`, camisas e animações de teste | os 6 primeiros publicados (27/11–02/12) |
| `lote1/som/` | `som_v*.py`: trilha, efeitos e narração de cada vídeo do lote 1 | idem |
| `lote2/rig/` | `v_<nome>.mjs` do lote 2 (united99, dortmund-camisetas, portugal2004, maradona, ronaldo28, zlatan, adriano, brasil2021, delpiero, glass, maracanazo, milla, mwepu) | publicados: United 99 elevador (03/12), Portugal 2004 (04/12), Dortmund camisetas (05/12); os outros 10 foram renderizados e não publicados |
| `lote2/lote/` | `render.sh` (render do lote 2), `prev.sh`, `revisar.py`, `capa.py`, `sprites.sh` | idem |
| `lote2/som/` | `som_<v>.py` de cada vídeo do lote 2 | idem |
| `lote2/mundo3d/` | campo 3D em three.js + puppeteer: `world_gen.js`, `render_gen.mjs`, `index.html`/`gen.html`, `cfg/<v>.json` (câmera e jogada de cada vídeo) | planos de campo 3D (gols, escanteio, câmera lenta) |
| `comum/rig/` | `fig4.mjs`, `fig6.mjs`, `pose4.mjs`, `sheet5.mjs`, `sheet.py`: folhas de pose e export para o Figma | folhas de personagem |
| `comum/audio/` | `sfxlib.py` (biblioteca de efeitos sintetizados + torcida) e `sfx2.py` (torcida sintética, sem arquivo) | som de todos |
| `comum/LEIA-fj-motor-original.md` | o LEIA do pacote fj-motor original | — |
| `texturas-doodle-lote3/` | `disp0–5.png` e `paper0–3.png`: as texturas ORIGINAIS do doodle (22 MB) | só o lote 3 (não publicado) |

**O que não veio:**
- `node_modules`, sprites `sp_*` e os PNGs de quadro: 1,8 GB, regeneráveis;
- os arquivos Mixkit: a licença não permite redistribuir;
- o `PLANO.md` interno do lote 2, que tinha notas de revisão que não são para o repositório público.

## O motor da época é o mesmo do `animador/rig/`

`fm2.mjs` (com o `stadium()`), `torcida.mjs` (com o `fans()`), `fmkit.mjs`, `views.mjs`, `char4.mjs`, `chars.mjs`, `kits5.mjs` e `run_vid.mjs` são **iguais** aos do `animador/rig/`. Só há duas diferenças:
- o caminho `NARR` em `fm2.mjs`;
- a chave `FM_SEM_BONECOS` em `torcida.mjs`, que desliga o `fans()`.

Ou seja, a arquibancada diferente não vinha de outro `stadium()`. Vinha do **uso**:
- nenhum dos 9 publicados chama `fans()`. Confira com `grep -c "fans(" lote1/rig/*.mjs lote2/rig/v_united99.mjs lote2/rig/v_portugal2004.mjs lote2/rig/v_dortmund.mjs`, que dá 0 em todos;
- os módulos que chamam `fans()` (glass, zlatan, maracanazo, delpiero, milla, mwepu do lote 2 e os do lote 3) **nunca foram publicados**.

O visual dos publicados é `stadium()` puro: pontinhos nas cores dos times sobre `#141822`, refletores e grama.

## Como o lote 2 renderizava (sem doodle)

`lote2/lote/render.sh <v> <módulo> <nome> <versão>`:
1. `node -e …` grava `tl.json` (N, HOLDS, FREEZE) do módulo;
2. `run_vid.mjs` gera os SVGs de cada quadro, em 4 processos;
3. `rsvg-convert -w 1080 -h 1920` converte para PNG;
4. `python3 <v>/som.py` monta o `som.wav`;
5. ffmpeg: 24 fps, libx264 `-preset veryfast -crf 20`, `loudnorm=I=-14:TP=-1.5`, AAC 192k.

Os planos 3D vinham de `mundo3d`:
- `cfg/<v>.json` define a jogada e a câmera;
- `render_gen.mjs` grava os PNGs;
- os sprites dos jogadores (`sprites.sh` → `sprites_l1.mjs`) são o mesmo personagem 2D em cartão;
- o módulo `v_<nome>.mjs` aponta para esses PNGs como `<image>` dentro do SVG do quadro.

O render atual (`animador/lote3/render3.sh`) faz o mesmo, em duas camadas:
- cena e texto separados;
- `post.py`, que com o padrão limpo só junta as camadas.

## Texturas do doodle (só para referência)

| arquivo | formato | conteúdo |
|---|---|---|
| `disp0.png`–`disp5.png` | 1080×1920, 3 canais | B = 128 fixo; G e R com ruído (desvio ~45) → deslocamento de até ±3,5 px (escala 7) |
| `paper0.png`–`paper3.png` | 1080×1920 RGBA | cor RGB 115,87,51 (marrom), alfa médio 21,5 (máx. 60), aplicado a 70% |

Ritmo da troca: textura `(quadro // 3) % 6` e papel `(quadro // 3) % 4`, ou seja, troca a cada 3 quadros (8 vezes por segundo). É isso que aparece como pico na frequência 1/3 na medida de tremor.
- Com estas texturas originais, o Messi v6 já tinha pico ~2,5. Também tremia, só que menos.
- Com as texturas regeneradas pelo `gen_tex.py` (mais contraste), o v7 foi a 20,6.

As duas versões ficam fora do padrão (≤ 1,0).

## Sons de torcida (Mixkit, licença gratuita, sem redistribuição)

`comum/audio/sfxlib.py` carrega, da pasta `sfx/`:

| uso | nome do arquivo no projeto | item no site mixkit.co |
|---|---|---|
| ambiente de estádio (laço de fundo) | `torcida-ambiente_mixkit-2097.wav` | Mixkit #2097 (crowd ambience) |
| grito de gol | `torcida-grito_mixkit-3022.wav` | Mixkit #3022 (crowd cheer) |
| grito curto | `torcida-grito2_mixkit-2110.wav` | Mixkit #2110 (short crowd shout) |

Sem os arquivos, o `animador/audio/sfx2.py` gera torcida sintética, e é ela que o animador agendado usa. Para usar a do Mixkit:
1. baixar os três itens pelo número no mixkit.co;
2. converter para WAV 48 kHz;
3. salvar em `animador/audio/sfx/` com os nomes acima.

Não suba esses WAVs para o repositório.

## Vídeos publicados correspondentes

Os MP4 dos publicados estão em `referencia/publicados-antigos/<slug>/`, e o ranking por visualização está em `referencia/exemplos/README.md`.

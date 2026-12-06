> **[06/12 · radar-noturno]** O animador agendado (Football Mythos Animador) deve ler antes `referencia/metodos/football-mythos-animador.md`: ciclo de revisão com o animador-lote3, Figma, regra de visual (sem tremor do doodle, sem bonecos de torcida) e o que já deu errado.

# Animador · Football Mythos

Código completo para animar os Shorts do Football Mythos (canal dark da Football Jersey). O vídeo é desenhado por código: cada quadro é um SVG gerado por um módulo `.mjs`, convertido em PNG, pós-processado (traço "doodle") e montado com som sintetizado e narração por TTS.

- Formato: 1080×1920, 24 fps, narração em inglês, legendas queimadas.
- Tudo assume a base `/work/animador`. O `setup.sh` cria esse caminho como atalho para esta pasta.

## 1. Preparar a máquina (uma vez por container)
```bash
git clone --depth 1 https://github.com/lucasliamV4/radar-mythos
bash radar-mythos/animador/setup.sh
```
O `setup.sh` instala `rsvg-convert`, `ffmpeg` e as bibliotecas Python. Também copia as fontes Barlow Condensed e gera as texturas do traço em `lote3/tex`.

Precisa de Node 18 ou mais novo (sem pacotes npm).

## 2. Fazer um vídeo do zero (passo a passo)
1. **Pauta.** Leia na `content_queue` a pauta com `status='roteiro'` (`script_md`, `fatos_verificar`, `capa`, `titulo_youtube`).
   - Confira os fatos antes de desenhar.
   - Leia o `creative_brief` mais recente: ele manda nas regras de capa, título e estrutura.
2. **Narração.** Gere com TTS (ver seção 5) o texto das falas separadas por `... ... ...`.
   - Salve o bruto e escreva `falas.txt` com uma fala por linha.
   - Rode:
     ```bash
     python3 /work/animador/lote3/tools/narr_build.py <v> bruto.wav falas.txt
     ```
   - O script cria `lote3/narr/narr_<v>.wav`, encurta as pausas (≤ 0,42 s dentro da fala e 0,62 s entre falas) e grava os tempos em `segs.json`/`textos.json`.
3. **Pasta do vídeo.** Rode:
   ```bash
   bash /work/animador/novo_video.sh <v>
   ```
   Ela cria `lote3/<v>/` (`frames`, `bg`, `txt`, atalho para as texturas) e um `som.py` copiado do modelo.
4. **Módulo.** Copie `rig/v3_neymar.mjs` para `rig/v3_<v>.mjs` (é o modelo mais novo, já no brief de 05/12) e reescreva os planos. Para história afetiva com planos parados, copie a pose viva (`whoV`, `NITE`, `dust`) de `rig/v3_messi.mjs` (v8). Estilo e critérios: `referencia/metodos/processo-animacao.md` e `criterios-animacao.md`.
   - O módulo exporta:
     - `N` (total de quadros) e `D0`;
     - `TL` (tempos para o som);
     - `HOLDS` (paradas de propósito);
     - `frame(f)`, que devolve o SVG;
     - `DOODLE` (0 ou 1, intensidade do traço por quadro).
   - Tempo sempre em quadros, `q(seg) = round(seg*24) + D0`.
5. **Prévia rápida** (folha 270×480 em `lote3/<v>/prev.jpg`):
   ```bash
   cd /work/animador/lote3 && bash prev.sh <v> ./v3_<v>.mjs "0 100 200 300"
   ```
   Veja a folha antes de renderizar.
6. **Som.** Edite `lote3/<v>/som.py`:
   - ele usa `audio/sfx2.py`: `put`, `pad`, `crowd`, `kick`, `thud`, `whoosh`, `net`, `swell`, `narr`, `finish2`;
   - toda batida e todo impacto ficam no quadro do evento;
   - `narr(..., [[0, duração, D0, 1.0]])` põe a narração inteira a partir de `D0`.
7. **Render completo** (~0,4 s por quadro). Grava `lote3/<v>/football-mythos_<v>_v<n>.mp4`:
   ```bash
   bash render3.sh <v> ./v3_<v>.mjs <v> <n>
   ```
   - Para renderizar só um trecho: `bash render3.sh <v> ./v3_<v>.mjs <v> <n> 100-200`.
8. **Revisão.** Rode:
   ```bash
   python3 tools/revisar.py <v> <v>/football-mythos_<v>_v<n>.mp4
   ```
   - Ele gera a folha de contato `folha_contato.jpg` e roda a checagem de quadros mortos.
   - Trecho parado de mais de 0,5 s fora de `HOLDS` é P1: corrija com movimento de câmera, ação secundária ou corte.
9. **Capa.** A capa é o quadro 0:
   ```bash
   ffmpeg -i video.mp4 -frames:v 1 capa.png
   ```
   - Para capa a partir de um quadro sem texto: `tools/capa.py`.
   - Para vídeo antigo, já publicado: `tools/capa_mp4.py` (aproxima no rosto e escreve o título).
10. **Entrega.** Use o arquivo `football-mythos_<peca>_v<n>.mp4`.
    - Escreva também o `entrega_<v>.md`: fatos, capa, título, descrição (1ª linha = a pergunta final), comentário fixado e patrocínio.
    - Atualize a `content_queue` (`status`, `notes` com o arquivo e o horário).
11. **Limpeza.** Apague os `f*.png` de `bg/`, `txt/` e `frames/` depois de conferir o mp4 (cada vídeo ocupa ~3 GB em PNG).

## 3. O motor (rig/)
- **`fm2.mjs`**: base de cena:
  - `camBlock(l, len, moves, cx, cy)`: câmera com push, pan e cortes internos;
  - `stadium(l, opts)`: arquibancada pontilhada e céu;
  - `board(x, y, a, score, b, o)`: placar;
  - `tv(x, y, w, h, conteúdo, brilho)`;
  - textos:
    - `text(str, hlIndex, l, {size, x, y, maxW, style: "blur"|"wipe", stagger, out})`: entra animado;
    - `textStatic(...)`: parado (capa);
    - `"|"` quebra a linha; a palavra de índice `hlIndex` em diante fica em verde-limão `#b8f135`;
  - `SHADE(y, opac)` (degradê no alto), `darken(a)`, `flashRect(a, cor)` e `vig()`;
  - `svgFrame()` fecha o SVG.
- **`fmkit.mjs`**: personagens:
  - `who(view, pose, M, x, y, s, opts)`, com `view` = `"front"`, `"back"` ou `"side"`;
  - `opts`: `{ close: true }` (rosto sem esticar), `shadow`, `filter: "silDark"` (silhueta escura), `mirror`;
  - poses de lado: `PZ({ ...REST, hip, lean, footN, footF, upN, foreN, upF, foreF, headRot })`, `runPose(fase, X0, {lean})`, `sitSide`;
  - frente e costas: `{ bob, armL: [ângulo, cotovelo], armR, handL, handR, headRot, face: { mouth: "smile"|"sad"|"press"|"open", brow: -1..1, look: [x, y], eyes } }`.
- **Adulto parece adulto** (regra do dono): `build: { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 }`.
  - Barba, bigode e rala ajudam a ler a idade.
  - Torcida de bonecos (`torcida.mjs`, `fans(...)`): **desligada por padrão** (`FM_SEM_BONECOS=1` no `render3.sh`); os publicados não têm bonecos, só a arquibancada de pontinhos do `stadium()`.
- **Elencos**: `casts_lote1.mjs` (`CASTS_L1.p10_neymar`...) e `castL1Plain(id)`.
  - Camisa com nome nas costas: use `player(KIT, {...})` de `chars.mjs`.
  - As camisas ficam em `kits5.mjs`: `kit({ base, line, collar: crew(cor, l), cuff, name, number, nameStyle, numStyle, shorts: shorts(...), sock: sock(...), armband, front/back/side: listras })`.
- **Camisa sem jogador** (capa do Neymar): `who` com pele e cabelo `NONE` (`C.ghost`) + duas mãos desenhadas.
- **Junções** (articulações, gola sobre o pescoço, manga sobre o ombro): peças do mesmo elemento que se completam, com uma peça de apoio na frente para parecer uma peça só.

## 4. Regras de tela (valem para todo vídeo)
- **Legenda queimada** em todas as falas:
  - `y = 362`, `x = 130`, tamanho 84, `maxW = 820`; caixa alta ou frase como no roteiro, sempre com a palavra-chave em limão (`hlIndex`);
  - texto branco com sombra e sem retângulo;
  - não aparece durante cartelas nem na capa.
- **Área segura**: 288–1248 px (vertical) e 120–888 px (horizontal).
- **Capa = quadro 0**:
  - um elemento ocupando 60% ou mais da tela;
  - 3–5 palavras no terço de cima, 1 em verde-limão;
  - a estrela reconhecível (nome e número na camisa).
- **Duração**: 35–45 s (principal) ou 15–20 s (leve).
- **Final**: pergunta de 2 opções, falada e escrita, parada ~2 s.
- **Movimento**:
  - nada linear; corte a cada 1,5–2 s;
  - zoom no objeto na virada;
  - 0,5 s de silêncio antes da última fala.
- **Cartela de salto no tempo**: tela cheia, 1–1,5 s.
- **Nomes**: nunca usar o nome do assistente de IA em arquivos, camadas, textos de teste ou entregas.

## 5. Narração (TTS)
Ver a linha `narracao` da `migration_context` no Supabase.

Resumo:
- Gemini 3.8 Flash TTS, voz **Neno** ("Deep and velvety · Deep pitch").
- Estilo: `Intimate documentary storyteller, close to the mic, warm and low, unhurried, a little emotional`.
- A chave fica na variável `GEMINI_API_KEY`.

## 6. Som
- `audio/sfx2.py` sintetiza tudo em código: kick, thud, pad, whoosh e rede.
- A torcida usa 3 gravações da Mixkit (licença Mixkit, não redistribuídas aqui) em `audio/sfx/`:
  - `torcida-ambiente_mixkit-2097.wav`
  - `torcida-grito_mixkit-3022.wav`
  - `torcida-grito2_mixkit-2110.wav`
- Sem esses arquivos, a torcida vira ruído filtrado sintético.
- Loudness final: −14 LUFS, pico −1,5 dB (no `render3.sh`).

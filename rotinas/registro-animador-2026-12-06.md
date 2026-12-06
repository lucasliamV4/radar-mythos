# Registro do animador · 06/12/2026 · refação dos vídeos #13 Messi, #12 Maldini, #2 Glass, #4 Del Piero

Situação: os 4 vídeos foram renderizados com narração final, mas o dono **reprovou** o resultado em 06/12: "estão tremidos" e "a própria arquibancada tem um estilo de desenho diferente do que nós fazemos habitualmente". Os 4 voltaram para `animacao` na content_queue e as tarefas #45, #46, #48 e #49 foram reabertas. Mwepu (#47) e Milla (#50) nem chegaram a ser renderizados (cota do TTS). **Nada foi publicado.** O animador está parado, aguardando o dono subir no Supabase os pipelines que explicam como os vídeos eram feitos.

## 1. Como os vídeos foram feitos nesta execução (passo a passo)
1. **Código:** `git clone -b animador` de lucasliamV4/radar-mythos e depois `animador/setup.sh`. O setup instala rsvg, ffmpeg e as libs Python, copia as fontes e **gera as texturas do traço** (`lote3/tools/gen_tex.py` → `lote3/tex/disp0-5.png` e `paper0-3.png`, "semente fixa").
2. **Módulos:** os `v3_<v>.mjs` da execução anterior (branch renders, `renders/<id>-<v>/`) foram copiados para `animador/rig/`. É o formato "história afetiva" do brief de 03/12, feito a partir do modelo `v3_neymar.mjs`.
3. **Narração antiga:** os `narr_<v>.wav` que o dono subiu na raiz do branch `main` (commit 9a935e22), copiados para `lote3/narr/antigas/`.
4. **Falas novas:** Gemini API, modelo `gemini-3.8-flash-tts`, voz Neno. A chave está no segredo de rede do ambiente (cabeçalho x-goog-api-key, nunca gravada).
   - 1ª tentativa errada: com o estilo no começo do texto ("Intimate documentary storyteller…:"), a voz **leu o estilo em voz alta**. Corrigido com o prompt "Read aloud in an <estilo> voice:\n\n<texto>".
   - Cada take foi conferido por transcrição automática (gemini-3.8-flash).
   - A cota gratuita é de 10 pedidos por dia por modelo e acabou antes de Mwepu e Milla.
5. **Corte das falas:** `lote3/tools/falas_novas.py` recorta cada fala do take, encurta as pausas internas (≤ 0,3–0,42 s), aplica −3 dB e, quando precisa caber em 45 s, atempo de 1,05 a 1,2. A saída vai para `lote3/narr/novas/<v>_NN.wav`.
6. **Emenda:**
   - **Messi:** `lote3/tools/emendar.py` com `narr/plano_messi.json` monta a abertura nova, o trecho antigo de 5,9 a 39,5 s e a pergunta nova em `narr_messi.wav`. O `som.py` antigo foi mantido.
   - **Maldini, Glass e Del Piero:** `lote3/tools/som_remonta.py <v>` roda o som.py antigo na linha do tempo antiga e recorta leito e voz nos mesmos trechos (KEEP) do vídeo. Na capa entra a fala nova de abertura (sem a voz antiga). Na pergunta, a fala nova vem 0,5 s depois da última fala do corpo. A mixagem é a mesma do finish2.
   - **Maldini:** trocadas também as falas do álbum.
7. **Ajustes nos módulos:**
   - CF/QF (capa e pergunta) no tamanho das falas, todos com 44,9–45,0 s.
   - Del Piero: respiro antes de "Why him?" de 1,0 para 0,4 s.
   - Maldini: a câmera da capa agora anda os CF quadros.
8. **Render:** `render3.sh` (SVG → rsvg → `post.py` com o traço doodle → mp4 com som −14 LUFS), depois `revisar.py` (0 quadros mortos nos 4) e o checklist do brief 05/12.
9. **Entrega:** branch renders, commits db9f923 e 59b04e8 (mp4, capa, folha de contato, entrega_<v>.md). Código e narração no branch animador, commit a3d5eb3.

## 2. O que está dando errado e onde percebi

### 2.1 Tremor (P0) — causa principal confirmada: o pós "doodle"
- **O que é:** `lote3/tools/post.py` aplica, nos quadros em que o módulo marca `DOODLE > 0`, um deslocamento de pixels (`cv2.remap` com `tex/disp{(f//3)%6}.png`, até ±3,5 px), uma matriz sépia e uma textura de papel (`paper{(f//3)%4}`). As texturas **trocam a cada 3 quadros**, e o traço "ferve" (treme).
- **Onde aparece:** Messi em 67% dos quadros (126–850), Maldini 56%, Glass 29% e Del Piero 21%. São as cenas de "memória".
- **Por que está diferente:** as texturas originais da máquina antiga **não foram migradas**. O `setup.sh` gera texturas novas no `gen_tex.py`, uma aproximação: ruído suave de escala 9 px e amplitude ±45 em 255.
- **Medição** (diferença média entre quadros seguidos, 270×480, cinza; script `rotinas/tremor.py` neste branch):
  - Messi 6,25–13,8 s com doodle: média 1,97, com o padrão **1,1 · 4,1 · 1,2 · 1,2 · 4,2 …** (salto a cada 3 quadros = tremor).
  - O mesmo trecho com `FM_SEM_DOODLE=1`: média 0,82, padrão estável 1,1–1,2 (**sem tremor**).
  - As prévias mudas da execução anterior (mesmo pipeline remontado) dão o mesmo número dos renders de hoje (Messi 2,86 contra 2,87): o problema vem do **pipeline migrado**, não da emenda da narração.
- **Comparação com os publicados:** os quadros dos vídeos do canal (i.ytimg.com: oardefault, maxres1–3 de UP5rAKgYnjw, L31CsvMH76U, FSb0-jIHOuU, MpIwJ6nmQ_4, k-QZayxmbeo, tHDuxhnp_Sg) são **vetor limpo e chapado**, sem papel, sépia ou traço tremido. Não foi possível baixar os vídeos (youtube.com bloqueado nesta rede), então o movimento dos publicados não foi medido, só os quadros parados.

### 2.2 Arquibancada em outro estilo (P0)
- Os publicados (ex.: tHDuxhnp_Sg, "92'") têm a torcida em **fileiras horizontais de traços/pílulas, escuras, no fundo**. Os de hoje têm uma **parede densa de bolinhas coloridas** (`stadium()` de `rig/fm2.mjs`), que ainda pisca porque as bolinhas pulam (`jump`).
- Os módulos v3 também desenham **bonecos de torcedor** na frente (`fans()` de `rig/torcida.mjs`, 16 chamadas em messi/glass/delpiero/maldini). Isso não aparece nos publicados.
- **Medição:** nas cenas de estádio a diferença entre quadros fica em 5–7 **com ou sem** os bonecos (Messi 36,7–40 s: 6,2 → 6,8; Del Piero 19,6–23,4 s: 5,9 → 6,6). O pisca-pisca vem do `stadium()`, não só dos bonecos.
- **Conclusão:** o `fm2.mjs`/`torcida.mjs` do branch animador não reproduz o estilo de estádio dos vídeos publicados. Falta o código (ou a versão) que gerava aquela arquibancada.

### 2.3 Outros pontos (P1/P2)
- **Torcida sintética:** as 3 gravações da Mixkit (`audio/sfx/torcida-*.wav`) não estão no repositório e o site estava bloqueado. O som de torcida virou ruído filtrado.
- **Del Piero, 5–7,5 s:** a legenda "MADRID, NOVEMBER 2008." aparece junto com a cartela "BERNABÉU, NOVEMBER 5, 2008".
- **Ritmo das perguntas:** as perguntas finais foram aceleradas (atempo 1,1–1,2) para caber em 45 s. Vale ouvir se soam naturais.
- **Glass:** a 1ª montagem cortava o fim de "We never leave early." (o silêncio antes da pergunta). Corrigido antes da entrega.

## 3. Interruptores já criados (padrão desligado; nada muda sem eles)
- `FM_SEM_DOODLE=1` em `lote3/tools/post.py`: zera o doodle (sem deslocamento, sépia nem papel).
- `FM_SEM_BONECOS=1` em `rig/torcida.mjs`: `fans()` não desenha nada.
- **Ainda não resolvem a arquibancada** (o `stadium()` continua o de bolinhas). Foram usados só no teste; os 4 mp4 entregues não os usam.

## 4. O que o animador precisa do dono para refazer certo
1. O pipeline/código com que os vídeos publicados foram feitos: principalmente a função de estádio/arquibancada, as texturas originais (`tex/`), se o doodle existia nos publicados e com que intensidade, e as gravações de torcida.
2. Um ou dois mp4 publicados de exemplo (para medir o movimento quadro a quadro).
3. A confirmação de que o formato "história afetiva" deve usar o mesmo visual limpo dos publicados.

## 5. Estado no banco (06/12)
- **content_queue:** #13, #12, #2 e #4 voltaram para `animacao` (o dono reprovou o visual). Os títulos e legendas novos foram mantidos. Nada foi publicado e a grade não foi tocada.
- **mission_tasks:**
  - #45, #46, #48 e #49 reabertas, com o motivo.
  - #47 e #50 abertas: falta gravar as falas (cota do TTS).
  - Há também uma verificação independente (papel do Radar) gravando linhas `kind='verificacao_video'`: ela avaliou só roteiro e regras de tela, não o estilo.

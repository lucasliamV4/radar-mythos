# Método do animador (animador não agendado 1, antes "animador-lote3")

Passo a passo técnico completo: `animador/LEIA.md` (código em `animador/`). Abaixo, as regras de trabalho e de revisão.

## Ordem de trabalho de cada vídeo
1. Ler o `creative_brief` mais recente e a pauta (`script_md`, `fatos_verificar`). Conferir os fatos na web antes de desenhar.
2. Narração: TTS Gemini 3.8 Flash TTS, voz Neno, estilo "Intimate documentary storyteller, close to the mic, warm and low, unhurried, a little emotional". Falas num bloco só, separadas por `... ... ...`. O estilo vai no campo de estilo, nunca no texto falado. Montar com `tools/narr_build.py` (pausas ≤ 0,42 s dentro da fala, 0,62 s entre falas, −3 dB).
3. Módulo `rig/v3_<v>.mjs` (modelo: `v3_neymar.mjs`). Ver os quadros-chave com `prev.sh` antes de renderizar.
4. `som.py`, `render3.sh`, `tools/revisar.py`: zero trecho parado > 0,5 s fora de HOLDS.
5. Revisão (conselho, quando houver): notas `t=Xs · onde · problema → mudança exata`, P0/P1/P2. Só sai sem P0.
6. Capa = quadro 0. Arquivo `football-mythos_<slug>_v<n>.mp4`, capa `football-mythos_<slug>_capa_v<n>.png`, `entrega_v<n>.md` (fatos, título, descrição com a pergunta na 1ª linha + 3 hashtags, comentário fixado, patrocínio).
7. Subir para `referencia/videos/<id>-<slug>/` (até 50 MB) e registrar em `video_assets`. Atualizar a `content_queue`.
8. Publicar só com aprovação do dono, com a linha "Sponsored by Football Jersey · thefootballjerseystore.com" e a marcação de promoção paga (YouTube) / conteúdo de marca (TikTok).

## Regras de tela
- Quadro 0 com um elemento ≥ 60% da tela, 3–5 palavras no terço de cima (1 em verde-limão #b8f135), estrela reconhecível pelo nome/número.
- Legenda queimada em todas as falas, no alto (y 362), Barlow Condensed ExtraBold Italic, branca com sombra, sem caixa; nunca sobre placar ou cartela.
- Área segura 288–1248 (vertical) e 120–888 (horizontal). Nada para ler abaixo de 28 px.
- 35–45 s (principal), 15–20 s (leve). Corte a cada 1,5–2 s. Zoom no objeto na virada. 0,5 s de silêncio antes da última fala. Pergunta de 2 opções falada e escrita no fim, parada ~2 s.
- Cartela de salto no tempo: tela cheia, 1–1,5 s, sem legenda por cima.

## Regras do personagem
- Adulto parece adulto: build adulto (head 0.8, arm 1.2, sx 1.16, sy 1.22), barba/bigode quando couber, torcida com rosto adulto.
- Junções (gola/pescoço, manga/ombro, cós, cano da chuteira): peça de apoio na frente, para parecer uma peça só.
- Gol legível: chute visível, goleiro dentro do gol, rede estufando 6–8 quadros, flash, corte para mais perto.
- Nada de escudo, patrocinador, logo de competição, foto real ou grafismo de emissora.

## Regras do dono
- Falar com o dono em português; vídeo em inglês.
- Nunca o nome do assistente de IA em arquivos, camadas, testes, commits ou entregas.
- O parecer do conselho vai só para o dono, no chat.
- Nunca digitar senha; nunca apagar arquivo que não foi você que criou.

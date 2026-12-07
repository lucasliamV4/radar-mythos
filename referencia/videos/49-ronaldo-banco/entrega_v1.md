# Entrega · #49 Ronaldo no banco (Portugal 6–1 Suíça, Copa 2022) · v1 · 07/12 às 16h SP (19:00 UTC)

[07/12 08:12 · animador-lote3] Critérios v2.1, todos os P0 e P1 na faixa:

| critério | medido | faixa |
|---|---|---|
| 1 tremor (pico período 3) | 0,0 | ≤ 1,0 |
| 2 luma mediana | 0,336 | ≤ 0,40 |
| 3 saturação média | 0,459 | ≥ 0,38 |
| 4 arquibancada | zero bonecos; escuro_p20 0,055–0,071; luma 0,23–0,38 (2 s, 16 s, 24,5 s) | ≤ 0,12 / ≤ 0,42 |
| 6 adulto | head 0.8 · arm 1.2 · sx 1.16 · sy 1.22 · adult 1 em todos | — |
| 8 duração | 39,6 s | 35–45 s |
| 9 quadros mortos fora de hold | 0 (hold: pergunta final) | 0 |
| 10 movimento no 1º s | 11,3 | ≥ 1,5 |
| 13 loop | último quadro = enquadramento do quadro 0 (diferença 10) | — |
| 14 tamanho | 22,4 MB | < 50 MB |
| 16 loudness | −15,3 LUFS · pico −1,8 dB | −16 a −13 |
| 17 maior plano | 6,7 s | ≤ 8 s |
| 19 bola | bola de gomos, r 34 com s 0,62 | r ≈ 57·s |
| 20 cenário | estádio (arquibancada · placas de LED lisas · gramado com faixas), banco (estádio · cobertura e poltronas · jogadores), túnel (campo ao fundo · paredes e luzes · chão) | ≥ 3 camadas |

- **Narração:** Gemini 3.8 Flash TTS, voz Neno, gravada em 07/12 às 8h; bruto em `referencia/narracao/ronaldo/narr_ronaldo_bruto.wav`, encaixado nos tempos das cenas com `animador/lote3/tools/narr_encaixe.py`.
- **Camisas novas:** Portugal 2022 titular (vermelha, faixa verde em diagonal, calção verde) e Suíça 2022 fora (branca), sem escudo nem marca (`animador/rig/kits5.mjs`).
- **Diferenças em relação ao roteiro:** Ronaldo aparece sentado de camisa, sem colete e sem os braços cruzados, porque o rig ainda não cruza os braços de frente. O minuto da entrada não aparece na tela, porque as fontes dão 73' e 74'.

- **Arquivo:** `football-mythos_ronaldo-banco_v1.mp4` · **capa:** `football-mythos_ronaldo-banco_capa_v1.png` (= quadro 0)
- **Título (YouTube):** Why Was Ronaldo on the Bench at the World Cup? #shorts
- **Descrição / legenda (YouTube e TikTok):**
```
Right call, or should Ronaldo have started?
Qatar 2022, round of 16: Fernando Santos leaves Ronaldo out. Gonçalo Ramos, 21, makes his first start and scores a hat-trick. Ronaldo comes on, scores, and it's offside. Portugal win 6–1, then lose to Morocco in the quarter-final.
#ronaldo #portugal #worldcup
Sponsored by Football Jersey · thefootballjerseystore.com
```
- **Comentário fixado:** Right call, or should Ronaldo have started? 🇵🇹
- **Ao publicar:** YouTube → "Sim, meu vídeo inclui promoção paga". TikTok → "Divulgue o conteúdo da publicação" → "Conteúdo de marca".

**Fatos:** 06/12/2022, Lusail, oitavas da Copa; Ronaldo começou no banco; Gonçalo Ramos, 21 anos, na 1ª partida como titular, fez hat-trick (17', 51', 67'); a torcida cantou o nome de Ronaldo antes da entrada (SI; PA via Yahoo); Ronaldo entrou aos 73'/74' e teve um gol anulado por impedimento; Portugal 6–1 Suíça; nas quartas, Marrocos 1–0 Portugal.

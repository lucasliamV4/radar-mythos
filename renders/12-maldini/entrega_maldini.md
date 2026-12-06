# Entrega · #12 Cesare e Paolo Maldini · football-mythos_maldini_v5

**Status:** pronto, com narração final (06/12). Aguarda a aprovação do dono; sem horário na grade.

- Arquivo: `football-mythos_maldini_v5.mp4` · 44,9 s · 1080×1920 · 24 fps · AAC 48 kHz
- Prévia muda anterior (referência): `football-mythos_maldini_v5_previa-muda.mp4`
- Capa (quadro 0): `football-mythos_maldini_capa.png`
- Módulo: `v3_maldini.mjs` (copiar para `animador/rig/` no branch animador)

## Fatos
- Wembley, 22/05/1963: Milan 2–1 Benfica; Cesare Maldini capitão; primeiro clube italiano campeão europeu.
- Paolo nasceu em 26/06/1968 ("five years later").
- Paolo contou que conheceu a conquista do pai pelos álbuns de recortes (Gazzetta, 1998) → fala regravada "He grows up with one picture. His father, holding the cup."
- Old Trafford, 28/05/2003: Milan x Juventus (pênaltis), Paolo capitão ergue a taça; clube único da carreira.

## Capa / quadro 0
- Elemento: A Taça dos Campeões em tamanho grande, com duas braçadeiras de capitão nas alças (uma desbotada, 1963; uma viva, 2003), fundo vermelho-escuro com listras pretas.
- Texto de capa: **ONE CUP. TWO MALDINIS.**

## Título (YouTube)
Why Maldini Lifted His Father's Cup 40 Years Later

## Descrição (YouTube e TikTok)
```
Who was the greater captain: Cesare… or Paolo?
#maldini #acmilan #football

Sponsored by Football Jersey · thefootballjerseystore.com
```

## Comentário fixado
Who was the greater captain: Cesare… or Paolo?

## Patrocínio
Sponsored by Football Jersey · thefootballjerseystore.com (YouTube: "inclui promoção paga"; TikTok: "Conteúdo de marca").

## Narração (06/12)
- Gemini 3.8 Flash TTS, voz Neno, estilo da seção narracao.
  1. "One cup. Two captains. Forty years apart." — 0,08–4,1 s, sobre a capa (pausas ≤ 0,3 s, atempo 1,08)
  2. "He grows up with one picture." — no lugar de "He grows up hearing one story." (Gazzetta 1998)
  3. "His father, holding the cup." — no lugar de "The night at Wembley."
  4. "Who was the greater captain: Cesare… or Paolo?" — 41,1–44,4 s, depois de ~1 s de silêncio
- Corpo: narração antiga nos trechos 6,0–12,8 / 15,6–28,5 / 31,6–44,6 / 45,2–49,4 s, com as falas 2 e 3 trocadas no mesmo lugar. A −3 dB como a antiga. Narração final em animador/lote3/narr/narr_maldini.wav.
- Conferido por transcrição automática: falas na ordem, sem sobra das antigas ("Same club. Same armband." do começo antigo não vaza na capa).
- Som: `lote3/tools/som_remonta.py` (o som antigo recortado nos mesmos trechos do vídeo; capa e pergunta com o leito antigo sem a voz antiga). Torcida sintética: as gravações Mixkit não estão no repositório e o site estava bloqueado.
- Capa CF=100 quadros (a câmera da taça agora anda os 100 quadros; na 1ª tentativa ficavam 0,54 s parados) e pergunta QF=92 quadros.

## Revisão automática
```
quadros 1078 (N=1078) · diferença último×primeiro: 25.09
1078 quadros a 24 fps · trechos mortos fora de hold: 0
```

## Checklist do brief 05/12
1. O primeiro frame tem um único elemento grande que conta a história sem spoiler? — **sim (a taça com as duas braçadeiras; não diz quem ergue)**
2. Dá para saber quem é a estrela sem ler o título? — **sim, pelo texto da capa ("TWO MALDINIS"); o rosto não é de megastar (ponto para o Radar avaliar)**
3. Há alguém que tinha certeza, ou que perdeu o momento (ironia)? — **sim (o filho cresce com a foto do pai; a mesma taça 40 anos depois)**
4. O título fica sem número no início e, se houver megastar, ela está nos 3 primeiros termos? — **sim ("Why Maldini…")**
5. Os 2 primeiros segundos têm a contradição falada? — **sim (falada e escrita)**
6. O vídeo termina com uma pergunta de 2 opções, na tela e na fala? — **sim (falada e escrita)**
7. A capa é diferente das últimas 5? — **sim (primeira capa com taça + braçadeiras em fundo vermelho)**

Resultado: todos os itens sim (ou não se aplica), sem P0; narração final conferida.

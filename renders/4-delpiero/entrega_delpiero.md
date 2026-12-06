# Entrega · #4 Del Piero aplaudido no Bernabéu · football-mythos_delpiero_v8

**Status:** pronto, com narração final (06/12). Aguarda a aprovação do dono; sem horário na grade.

- Arquivo: `football-mythos_delpiero_v8.mp4` · 44,9 s · 1080×1920 · 24 fps · AAC 48 kHz
- Prévia muda anterior (referência): `football-mythos_delpiero_v8_previa-muda.mp4`
- Capa (quadro 0): `football-mythos_delpiero_capa.png`
- Módulo: `v3_delpiero.mjs` (copiar para `animador/rig/` no branch animador)

## Fatos
- 05/11/2008, Bernabéu: Real Madrid 0–2 Juventus (Champions); Del Piero marca dois (o 2º de falta) e sai aplaudido de pé pela torcida rival.
- 2006: Juventus rebaixada (Calciopoli); estrelas saem; Del Piero fica e joga a Serie B como capitão.
- 19 temporadas na Juventus (1993–2012) — fala cortada nesta versão.
- Pergunta: Ronaldinho também foi aplaudido de pé no Bernabéu (19/11/2005).

## Capa / quadro 0
- Elemento: Del Piero de costas em close (camisa listrada, DEL PIERO 10, braçadeira) diante do Bernabéu de pé aplaudindo.
- Texto de capa: **80,000 RIVALS. ONE MAN.**

## Título (YouTube)
Why Del Piero Got a Standing Ovation at the Bernabéu

## Descrição (YouTube e TikTok)
```
Greatest away ovation ever… or Ronaldinho 2005?
#delpiero #juventus #football

Sponsored by Football Jersey · thefootballjerseystore.com
```

## Comentário fixado
Greatest away ovation ever… or Ronaldinho 2005?

## Patrocínio
Sponsored by Football Jersey · thefootballjerseystore.com (YouTube: "inclui promoção paga"; TikTok: "Conteúdo de marca").

## Narração (06/12)
- Gemini 3.8 Flash TTS, voz Neno, estilo da seção narracao; pausas internas ≤ 0,3 s.
  1. "Eighty thousand rival fans. They stood up for him." — 0,08–4,1 s, sobre a capa (atempo 1,08)
  2. "Greatest away ovation ever… or Ronaldinho 2005?" — 39,3–44,7 s, depois de 0,51 s de silêncio (atempo 1,2)
- Corpo: narração antiga nos trechos 5,1–37,6 e 41,0–43,0 s; o respiro antes de "Why him?" caiu de 1,0 para 0,4 s para caber em 45 s. A −3 dB como a antiga. Narração final em animador/lote3/narr/narr_delpiero.wav.
- Conferido por transcrição automática do mp4: todas as falas na ordem, sem sobreposição e sem sobra das antigas.
- Som: `lote3/tools/som_remonta.py` (o som antigo recortado nos mesmos trechos do vídeo; capa e pergunta com o leito antigo sem a voz antiga). Torcida sintética: as gravações Mixkit não estão no repositório e o site estava bloqueado.
- Capa CF=100 quadros e pergunta QF=140 quadros, no tamanho das falas.
- Ponto para revisão (não é P0): de 5 a 7,5 s a legenda "MADRID, NOVEMBER 2008." aparece junto com a cartela "BERNABÉU, NOVEMBER 5, 2008" (informação repetida).

## Revisão automática
```
quadros 1078 (N=1078) · diferença último×primeiro: 37.72
1078 quadros a 24 fps · trechos mortos fora de hold: 0
```

## Checklist do brief 05/12
1. O primeiro frame tem um único elemento grande que conta a história sem spoiler? — **sim (DEL PIERO 10 de costas diante do estádio rival)**
2. Dá para saber quem é a estrela sem ler o título? — **sim (nome e número nas costas)**
3. Há alguém que tinha certeza, ou que perdeu o momento (ironia)? — **sim (o estádio que vaiava acaba aplaudindo)**
4. O título fica sem número no início e, se houver megastar, ela está nos 3 primeiros termos? — **sim ("Why Del Piero…")**
5. Os 2 primeiros segundos têm a contradição falada? — **sim (falada e escrita)**
6. O vídeo termina com uma pergunta de 2 opções, na tela e na fala? — **sim (falada e escrita)**
7. A capa é diferente das últimas 5? — **sim (diferente da de Messi: estádio cheio, camisa listrada)**

Resultado: todos os itens sim (ou não se aplica), sem P0; narração final conferida.

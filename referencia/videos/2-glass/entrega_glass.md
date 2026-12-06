# Entrega · #2 Jimmy Glass, Carlisle 1999 · football-mythos_glass_v4

**Status:** pronto, com narração final (06/12). Aguarda a aprovação do dono; sem horário na grade.

- Arquivo: `football-mythos_glass_v4.mp4` · 44,9 s · 1080×1920 · 24 fps · AAC 48 kHz
- Prévia muda anterior (referência): `football-mythos_glass_v4_previa-muda.mp4`
- Capa (quadro 0): `football-mythos_glass_capa.png`
- Módulo: `v3_glass.mjs` (copiar para `animador/rig/` no branch animador)

## Fatos
- 08/05/1999, Brunton Park: Carlisle x Plymouth, última rodada; Carlisle precisava vencer para não cair da Football League.
- 1–1 depois dos 90'; escanteio no último lance; o goleiro Jimmy Glass, emprestado pelo Swindon (3 jogos pelo clube), sobe à área.
- Cabeçada defendida, rebote, Glass marca; o Carlisle se salva.

## Capa / quadro 0
- Elemento: O placar/relógio do estádio em 90:00 (1–1), âmbar, com a silhueta de torcedores saindo embaixo.
- Texto de capa: **DON'T LEAVE EARLY.**

## Título (YouTube)
Thousands Left at 90 Minutes. Then This Happened.

## Descrição (YouTube e TikTok)
```
Greatest last-minute goal ever… or Agüero 2012?
#football #lastminute #footballhistory

Sponsored by Football Jersey · thefootballjerseystore.com
```

## Comentário fixado
Greatest last-minute goal ever… or Agüero 2012?

## Patrocínio
Sponsored by Football Jersey · thefootballjerseystore.com (YouTube: "inclui promoção paga"; TikTok: "Conteúdo de marca").

## Narração (06/12)
- Gemini 3.8 Flash TTS, voz Neno, estilo da seção narracao; pausas internas ≤ 0,3 s.
  1. "Your dad has one rule: we never leave early." — 0,08–3,5 s, sobre a capa (atempo 1,06)
  2. "Greatest last-minute goal ever… or Agüero 2012?" — 40,9–44,8 s, depois de 0,54 s de silêncio (atempo 1,15)
- Corpo: narração antiga nos trechos 5,4–9,2 / 15,8–31,8 / 32,85–50,2 s (ajustados para caber em 45 s); a −3 dB como a antiga. Narração final em animador/lote3/narr/narr_glass.wav.
- Som: `lote3/tools/som_remonta.py` (o som antigo recortado nos mesmos trechos do vídeo; capa e pergunta com o leito antigo sem a voz antiga). Torcida sintética: as gravações Mixkit não estão no repositório e o site estava bloqueado.
- Conferido por transcrição automática do mp4: todas as falas na ordem, sem sobreposição e sem sobra das antigas.
- Capa CF=84 quadros e pergunta QF=102 quadros, no tamanho das falas.

## Revisão automática
```
quadros 1078 (N=1078) · diferença último×primeiro: 25.99
1078 quadros a 24 fps · trechos mortos fora de hold: 0
```

## Checklist do brief 05/12
1. O primeiro frame tem um único elemento grande que conta a história sem spoiler? — **sim (o relógio no 90' com 1–1)**
2. Dá para saber quem é a estrela sem ler o título? — **não se aplica (sem megastar)**
3. Há alguém que tinha certeza, ou que perdeu o momento (ironia)? — **sim (os torcedores que saem antes perdem o gol)**
4. O título fica sem número no início e, se houver megastar, ela está nos 3 primeiros termos? — **sim ("Thousands Left…", sem número no início)**
5. Os 2 primeiros segundos têm a contradição falada? — **sim (falada e escrita)**
6. O vídeo termina com uma pergunta de 2 opções, na tela e na fala? — **sim (falada e escrita)**
7. A capa é diferente das últimas 5? — **sim (primeira capa de placar/relógio)**

Resultado: todos os itens sim (ou não se aplica), sem P0; narração final conferida.

# Entrega · #4 Del Piero aplaudido no Bernabéu · football-mythos_delpiero_v8 (PRÉVIA MUDA)

**Status:** prévia sem áudio. Falta narração: os .wav antigos não foram migrados e não há chave de TTS nesta execução. Não publicar esta versão.

- Arquivo: `football-mythos_delpiero_v8_previa-muda.mp4` · 43.0 s · 1080×1920 · 24 fps · sem áudio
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

## Falas novas a gravar (voz Neno, mesmo estilo)
1. "Eighty thousand rival fans. They stood up for him." — 0,0–3,0 s, sobre a capa
2. "Greatest away ovation ever… or Ronaldinho 2005?" — últimos 3,8 s, com 0,5 s de silêncio antes

## Montagem da narração
A prévia é capa + trechos do tempo antigo + pergunta. Recortar a narração antiga (tempos de `narr/segs.json`) assim:
1. 0,0–3.00 s: fala nova de abertura (sobre a capa).
2. trecho antigo 5.00–38.00 s.
3. trecho antigo 41.00–43.20 s.
   (no trecho 5,0–38,0 s entra 1,0 s de silêncio extra em 23,5 s, antes de "Why him?", como na versão anterior)
4. últimos 3.83 s: a pergunta (fala nova), com ~0,5 s de silêncio antes.

Falas antigas que ficam fora: "Eighty thousand rival fans stood up."; "For him."; "Nineteen years at Juventus."; "Send this to a rival fan who's still your friend."

Depois de gravar: emendar a −3 dB, atualizar `segs.json`/`textos.json`, ajustar `som.py` (N=1033, HOLDS) e rodar `render3.sh delpiero ./v3_delpiero.mjs delpiero 8` completo (com som).

## Revisão automática
```
quadros 1033 (N=1033) · diferença último×primeiro: 37.62
1033 quadros a 24 fps · trechos mortos fora de hold: 0
```

## Checklist do brief 05/12
1. O primeiro frame tem um único elemento grande que conta a história sem spoiler? — **sim (DEL PIERO 10 de costas diante do estádio rival)**
2. Dá para saber quem é a estrela sem ler o título? — **sim (nome e número nas costas)**
3. Há alguém que tinha certeza, ou que perdeu o momento (ironia)? — **sim (o estádio que vaiava acaba aplaudindo)**
4. O título fica sem número no início e, se houver megastar, ela está nos 3 primeiros termos? — **sim ("Why Del Piero…")**
5. Os 2 primeiros segundos têm a contradição falada? — **sim no texto; a fala depende da gravação (pendente)**
6. O vídeo termina com uma pergunta de 2 opções, na tela e na fala? — **sim no texto; a fala depende da gravação (pendente)**
7. A capa é diferente das últimas 5? — **sim (diferente da de Messi: estádio cheio, camisa listrada)**

Resultado: visual ok; falta a narração.

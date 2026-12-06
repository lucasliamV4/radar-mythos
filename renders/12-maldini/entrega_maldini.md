# Entrega · #12 Cesare e Paolo Maldini · football-mythos_maldini_v5 (PRÉVIA MUDA)

**Status:** prévia sem áudio. Falta narração: os .wav antigos não foram migrados e não há chave de TTS nesta execução. Não publicar esta versão.

- Arquivo: `football-mythos_maldini_v5_previa-muda.mp4` · 44.1 s · 1080×1920 · 24 fps · sem áudio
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

## Falas novas a gravar (voz Neno, mesmo estilo)
1. "One cup. Two captains. Forty years apart." — 0,0–3,0 s, sobre a capa
2. "He grows up with one picture." — no lugar de "He grows up hearing one story." (22,2–24,2 s do tempo antigo)
3. "His father, holding the cup." — no lugar de "The night at Wembley." (25,04–26,3 s do tempo antigo)
4. "Who was the greater captain: Cesare… or Paolo?" — últimos 4,2 s, com 0,5 s de silêncio antes

## Montagem da narração
A prévia é capa + trechos do tempo antigo + pergunta. Recortar a narração antiga (tempos de `narr/segs.json`) assim:
1. 0,0–3.00 s: fala nova de abertura (sobre a capa).
2. trecho antigo 6.00–12.80 s.
3. trecho antigo 15.60–28.50 s.
4. trecho antigo 31.60–44.60 s.
5. trecho antigo 45.20–49.40 s.
6. últimos 4.17 s: a pergunta (fala nova), com ~0,5 s de silêncio antes.

Falas antigas que ficam fora: "Same club."; "Same armband."; "Forty years apart."; "The first Italian team ever."; "Every season."; "Same shirt."; "Who taught you the game?"; "Send this to them."

Depois de gravar: emendar a −3 dB, atualizar `segs.json`/`textos.json`, ajustar `som.py` (N=1058, HOLDS) e rodar `render3.sh maldini ./v3_maldini.mjs maldini 5` completo (com som).

## Revisão automática
```
quadros 1058 (N=1058) · diferença último×primeiro: 25.01
1058 quadros a 24 fps · trechos mortos fora de hold: 0
```

## Checklist do brief 05/12
1. O primeiro frame tem um único elemento grande que conta a história sem spoiler? — **sim (a taça com as duas braçadeiras; não diz quem ergue)**
2. Dá para saber quem é a estrela sem ler o título? — **parcial: Maldini não é megastar de rosto; o nome está no texto da capa**
3. Há alguém que tinha certeza, ou que perdeu o momento (ironia)? — **sim (o filho cresce com a foto do pai; a mesma taça 40 anos depois)**
4. O título fica sem número no início e, se houver megastar, ela está nos 3 primeiros termos? — **sim ("Why Maldini…")**
5. Os 2 primeiros segundos têm a contradição falada? — **sim no texto; a fala depende da gravação (pendente)**
6. O vídeo termina com uma pergunta de 2 opções, na tela e na fala? — **sim no texto; a fala depende da gravação (pendente)**
7. A capa é diferente das últimas 5? — **sim (primeira capa com taça + braçadeiras em fundo vermelho)**

Resultado: visual ok; falta a narração (abertura, fala do álbum regravada e pergunta).

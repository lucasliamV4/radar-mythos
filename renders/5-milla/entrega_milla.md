# Entrega · #5 Roger Milla, Camarões 1990 · football-mythos_milla_v5 (PRÉVIA MUDA)

**Status:** prévia sem áudio. Falta narração: os .wav antigos não foram migrados e não há chave de TTS nesta execução. Não publicar esta versão.

- Arquivo: `football-mythos_milla_v5_previa-muda.mp4` · 42.2 s · 1080×1920 · 24 fps · sem áudio
- Capa (quadro 0): `football-mythos_milla_capa.png`
- Módulo: `v3_milla.mjs` (copiar para `animador/rig/` no branch animador)

## Fatos
- 1990: Milla, 38 anos, aposentado da seleção, jogava na Ilha da Reunião (JS Saint-Pierroise).
- O presidente Paul Biya pediu sua volta à seleção para a Copa da Itália.
- 4 gols saindo do banco (2 x Romênia, 2 x Colômbia), sempre dançando na bandeirinha; Camarões foi a primeira seleção africana nas quartas de final.
- 1994, aos 42 anos: gol contra a Rússia (o mais velho a marcar numa Copa).

## Capa / quadro 0
- Elemento: A bandeirinha de escanteio em close (haste grossa, bandeira amarela tremulando), estádio escurecido atrás.
- Texto de capa: **ROGER MILLA: TOO OLD?**

## Título (YouTube)
Why Roger Milla Came Back From Retirement at 38

## Descrição (YouTube e TikTok)
```
Greatest comeback: Milla 1990… or Ronaldo 2002?
#rogermilla #worldcup #football

Sponsored by Football Jersey · thefootballjerseystore.com
```

## Comentário fixado
Greatest comeback: Milla 1990… or Ronaldo 2002?

## Patrocínio
Sponsored by Football Jersey · thefootballjerseystore.com (YouTube: "inclui promoção paga"; TikTok: "Conteúdo de marca").

## Falas novas a gravar (voz Neno, mesmo estilo)
1. "Roger Milla was thirty-eight and retired. Then the phone rang." — 0,0–3,0 s, sobre a capa
2. "Greatest comeback: Milla 1990… or Ronaldo 2002?" — últimos 3,8 s, com 0,5 s de silêncio antes

## Montagem da narração
A prévia é capa + trechos do tempo antigo + pergunta. Recortar a narração antiga (tempos de `narr/segs.json`) assim:
1. 0,0–3.00 s: fala nova de abertura (sobre a capa).
2. trecho antigo 7.00–29.80 s.
3. trecho antigo 34.20–46.80 s.
4. últimos 3.83 s: a pergunta (fala nova), com ~0,5 s de silêncio antes.

Falas antigas que ficam fora: "He was thirty-eight, retired, and playing on an island."; "Then the phone rang."; "Goal. / Corner flag. / Dance. (2º gol)"; "Too old?"; "Send this to someone who thinks it's too late."

Depois de gravar: emendar a −3 dB, atualizar `segs.json`/`textos.json`, ajustar `som.py` (N=1013, HOLDS) e rodar `render3.sh milla ./v3_milla.mjs milla 5` completo (com som).

## Revisão automática
```
quadros 1013 (N=1013) · diferença último×primeiro: 29.83
1013 quadros a 24 fps · trechos mortos fora de hold: 0
```

## Checklist do brief 05/12
1. O primeiro frame tem um único elemento grande que conta a história sem spoiler? — **sim (a bandeirinha)**
2. Dá para saber quem é a estrela sem ler o título? — **parcial: Milla não é megastar; nome no texto da capa**
3. Há alguém que tinha certeza, ou que perdeu o momento (ironia)? — **sim (aposentado, cortado da lista, volta)**
4. O título fica sem número no início e, se houver megastar, ela está nos 3 primeiros termos? — **sim ("Why Roger Milla…")**
5. Os 2 primeiros segundos têm a contradição falada? — **sim no texto; a fala depende da gravação (pendente)**
6. O vídeo termina com uma pergunta de 2 opções, na tela e na fala? — **sim no texto; a fala depende da gravação (pendente)**
7. A capa é diferente das últimas 5? — **sim (primeira capa de bandeirinha)**

Resultado: visual ok; falta a narração.

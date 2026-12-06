# Entrega · #2 Jimmy Glass, Carlisle 1999 · football-mythos_glass_v4 (PRÉVIA MUDA)

**Status:** prévia sem áudio. Falta narração: os .wav antigos não foram migrados e não há chave de TTS nesta execução. Não publicar esta versão.

- Arquivo: `football-mythos_glass_v4_previa-muda.mp4` · 44.4 s · 1080×1920 · 24 fps · sem áudio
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

## Falas novas a gravar (voz Neno, mesmo estilo)
1. "Your dad has one rule: we never leave early." — 0,0–2,75 s, sobre a capa (substitui "You're twelve." + "Your dad says…")
2. "Greatest last-minute goal ever… or Agüero 2012?" — últimos 3,5 s, com 0,5 s de silêncio antes

## Montagem da narração
A prévia é capa + trechos do tempo antigo + pergunta. Recortar a narração antiga (tempos de `narr/segs.json`) assim:
1. 0,0–2.75 s: fala nova de abertura (sobre a capa).
2. trecho antigo 5.30–9.30 s.
3. trecho antigo 15.40–31.90 s.
4. trecho antigo 32.80–50.40 s.
5. últimos 3.50 s: a pergunta (fala nova), com ~0,5 s de silêncio antes.

Falas antigas que ficam fora: "You're twelve."; "Your dad says: "We never leave early.""; "The same pie."; "The same walk home."; "Carlisle lose a lot."; "Send this to the person who took you to your first game."

Depois de gravar: emendar a −3 dB, atualizar `segs.json`/`textos.json`, ajustar `som.py` (N=1065, HOLDS) e rodar `render3.sh glass ./v3_glass.mjs glass 4` completo (com som).

## Revisão automática
```
quadros 1065 (N=1065) · diferença último×primeiro: 26.23
1065 quadros a 24 fps · trechos mortos fora de hold: 0
```

## Checklist do brief 05/12
1. O primeiro frame tem um único elemento grande que conta a história sem spoiler? — **sim (o relógio no 90' com 1–1)**
2. Dá para saber quem é a estrela sem ler o título? — **não se aplica (sem megastar)**
3. Há alguém que tinha certeza, ou que perdeu o momento (ironia)? — **sim (os torcedores que saem antes perdem o gol)**
4. O título fica sem número no início e, se houver megastar, ela está nos 3 primeiros termos? — **sim ("Thousands Left…", sem número no início)**
5. Os 2 primeiros segundos têm a contradição falada? — **sim no texto; a fala depende da gravação (pendente)**
6. O vídeo termina com uma pergunta de 2 opções, na tela e na fala? — **sim no texto; a fala depende da gravação (pendente)**
7. A capa é diferente das últimas 5? — **sim (primeira capa de placar/relógio)**

Resultado: visual ok; falta a narração.

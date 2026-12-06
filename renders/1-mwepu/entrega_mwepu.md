# Entrega · #1 Mwepu Ilunga, Zaire 1974 · football-mythos_mwepu_v4 (PRÉVIA MUDA)

**Status:** prévia sem áudio. Falta narração: os .wav antigos não foram migrados e não há chave de TTS nesta execução. Não publicar esta versão.

- Arquivo: `football-mythos_mwepu_v4_previa-muda.mp4` · 44.0 s · 1080×1920 · 24 fps · sem áudio
- Capa (quadro 0): `football-mythos_mwepu_capa.png`
- Módulo: `v3_mwepu.mjs` (copiar para `animador/rig/` no branch animador)

## Fatos
- Copa de 1974 (Alemanha Ocidental): Zaire, primeira seleção da África subsaariana numa Copa.
- Derrotas por 2–0 (Escócia) e 9–0 (Iugoslávia); antes do jogo com o Brasil, ameaça de guardas do regime de Mobutu: perder por mais de 3 e não voltar para casa.
- Falta para o Brasil no fim do jogo; Mwepu sai da barreira e chuta a bola longe.
- Anos depois, Mwepu explicou que foi um protesto (contra os dirigentes/regime), não um erro.

## Capa / quadro 0
- Elemento: A bola (modelo dos anos 70) em close gigante, parada no gramado, com a barreira do Zaire desfocada atrás.
- Texto de capa: **EVERYONE LAUGHED AT THIS KICK.**

## Título (YouTube)
He Ran Out of the Wall and Kicked the Ball Away. Here's Why.

## Descrição (YouTube e TikTok)
```
A joke… or the bravest man on the pitch?
#worldcup #footballhistory #football

Sponsored by Football Jersey · thefootballjerseystore.com
```

## Comentário fixado
A joke… or the bravest man on the pitch?

## Patrocínio
Sponsored by Football Jersey · thefootballjerseystore.com (YouTube: "inclui promoção paga"; TikTok: "Conteúdo de marca").

## Falas novas a gravar (voz Neno, mesmo estilo)
1. "The whole world laughed at this free kick. Nobody asked why." — 0,0–3,0 s, sobre a capa
2. "A joke… or the bravest man on the pitch?" — últimos 3,7 s, com 0,5 s de silêncio antes

## Montagem da narração
A prévia é capa + trechos do tempo antigo + pergunta. Recortar a narração antiga (tempos de `narr/segs.json`) assim:
1. 0,0–3.00 s: fala nova de abertura (sobre a capa).
2. trecho antigo 10.60–32.10 s.
3. trecho antigo 34.40–43.80 s.
4. trecho antigo 45.75–52.20 s.
5. últimos 3.67 s: a pergunta (fala nova), com ~0,5 s de silêncio antes.

Falas antigas que ficam fora: "The world laughed at him for twenty-eight years."; "He wasn't stupid."; "He was scared."; "West Germany, 1974."; "Every second matters."; "For years, the clip is a joke."; "Send this to someone who judged too fast."

Depois de gravar: emendar a −3 dB, atualizar `segs.json`/`textos.json`, ajustar `som.py` (N=1056, HOLDS) e rodar `render3.sh mwepu ./v3_mwepu.mjs mwepu 4` completo (com som).

## Revisão automática
```
quadros 1056 (N=1056) · diferença último×primeiro: 30.23
1056 quadros a 24 fps · trechos mortos fora de hold: 0
```

## Checklist do brief 05/12
1. O primeiro frame tem um único elemento grande que conta a história sem spoiler? — **sim (a bola parada diante da barreira)**
2. Dá para saber quem é a estrela sem ler o título? — **não se aplica (sem megastar); a cena é o lance famoso**
3. Há alguém que tinha certeza, ou que perdeu o momento (ironia)? — **sim (o mundo riu sem saber da ameaça)**
4. O título fica sem número no início e, se houver megastar, ela está nos 3 primeiros termos? — **sim (sem número; sem megastar)**
5. Os 2 primeiros segundos têm a contradição falada? — **sim no texto; a fala depende da gravação (pendente)**
6. O vídeo termina com uma pergunta de 2 opções, na tela e na fala? — **sim no texto; a fala depende da gravação (pendente)**
7. A capa é diferente das últimas 5? — **sim (primeira capa com bola em close)**

Resultado: visual ok; falta a narração. Título novo sem número (o antigo também não tinha).

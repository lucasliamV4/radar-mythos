# Entrega · #13 Messi e a avó Celia · football-mythos_messi_v7 (PRÉVIA MUDA)

**Status:** prévia sem áudio. Falta narração: os .wav antigos não foram migrados e não há chave de TTS nesta execução. Não publicar esta versão.

- Arquivo: `football-mythos_messi_v7_previa-muda.mp4` · 44.6 s · 1080×1920 · 24 fps · sem áudio
- Capa (quadro 0): `football-mythos_messi_capa.png`
- Módulo: `v3_messi.mjs` (copiar para `animador/rig/` no branch animador)

## Fatos
- Avó Celia Oliveira Cuccittini levava Leo aos treinos do Grandoli (Rosario); a história do time com um jogador a menos foi contada por Messi e pelo técnico Salvador Aparicio.
- Celia morreu em maio de 1998; Messi tinha 10 anos (nasceu em 24/06/1987).
- Estreia oficial pelo Barcelona em outubro de 2004; Messi atribui o gesto de apontar para o céu à avó.
- Nota: na capa a camisa é do Barça com MESSI 10 (número icônico; em 2004–05 ele usava a 30). A capa não tem data, então não contradiz os fatos.

## Capa / quadro 0
- Elemento: Messi de costas, em close, camisa do Barça com MESSI e 10 nas costas, os dois indicadores apontando para um céu estrelado (a mesma imagem volta no cartão final, em loop).
- Texto de capa: **WHO IS MESSI POINTING AT?**

## Título (YouTube)
Why Messi Points to the Sky After Every Goal

## Descrição (YouTube e TikTok)
```
Greatest celebration ever… or Ronaldo's Siuuu?
#messi #football #shorts

Sponsored by Football Jersey · thefootballjerseystore.com
```

## Comentário fixado
Greatest celebration ever… or Ronaldo's Siuuu?

## Patrocínio
Sponsored by Football Jersey · thefootballjerseystore.com (YouTube: "inclui promoção paga"; TikTok: "Conteúdo de marca").

## Falas novas a gravar (voz Neno, mesmo estilo)
1. "Every time Messi scores, he points to the sky." — 0,0–3,0 s, sobre a capa (no lugar de "Every time he scores, he points up.")
2. "Here's who he's pointing at." — 3,5–5,0 s (no lugar de "Here's why.")
3. "Greatest celebration ever… or Ronaldo's Siuuu?" — 40,6–43,5 s, com 0,5 s de silêncio antes; tela parada na pergunta até 44,6 s

## Montagem da narração
Sem remontagem por trechos: o vídeo segue a narração antiga quase 1:1 (D0 = 2 quadros). Tirados todos os respiros antigos menos um: +0,6 s de silêncio antes de "So he still looks for her." (36,2 s), na cartela 1998 ↓ 2004. Trecho antigo usado: 6,08–39,32 s (de "Rosario, Argentina" a "Every goal."); a partir de 36,2 s, tudo desloca +0,6 s.

Falas antigas que ficam fora: "Every time he scores, he points up."; "Here's why."; "Send this to your grandma."

Depois de gravar: emendar a −3 dB, atualizar `segs.json`/`textos.json`, ajustar `som.py` (N=1070, HOLDS) e rodar `render3.sh messi ./v3_messi.mjs messi 7` completo (com som).

## Revisão automática
```
quadros 1070 (N=1070) · diferença último×primeiro: 27.27
1070 quadros a 24 fps · trechos mortos fora de hold: 0
```

## Checklist do brief 05/12
1. O primeiro frame tem um único elemento grande que conta a história sem spoiler? — **sim (Messi de costas, MESSI 10, apontando para o céu; não diz para quem)**
2. Dá para saber quem é a estrela sem ler o título? — **sim ("MESSI" grande no texto e nas costas)**
3. Há alguém que tinha certeza, ou que perdeu o momento (ironia)? — **sim (a avó nunca o viu virar profissional)**
4. O título fica sem número no início e, se houver megastar, ela está nos 3 primeiros termos? — **sim ("Why Messi…")**
5. Os 2 primeiros segundos têm a contradição falada? — **sim no texto da capa; a fala nova depende da gravação**
6. O vídeo termina com uma pergunta de 2 opções, na tela e na fala? — **sim no texto; a fala depende da gravação (pendente)**
7. A capa é diferente das últimas 5? — **sim (a primeira capa de costas sob céu estrelado; Neymar usa camisa amarela sem corpo)**

Resultado: visual aprovado pelo checklist; falta a narração (itens 5 e 6 na fala). NÃO pronto para 07/12 11:00 UTC sem áudio.

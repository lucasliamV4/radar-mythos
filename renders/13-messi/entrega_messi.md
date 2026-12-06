# Entrega · #13 Messi e a avó Celia · football-mythos_messi_v7

**Status:** pronto, com narração final (06/12). Aguarda a aprovação do dono para publicar em 07/12 11:00 UTC.

- Arquivo: `football-mythos_messi_v7.mp4` · 45,0 s · 1080×1920 · 24 fps · AAC 48 kHz · −15 LUFS integrado
- Prévia muda anterior (só para referência): `football-mythos_messi_v7_previa-muda.mp4`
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

## Narração (06/12)
- Falas novas gravadas no Gemini 3.8 Flash TTS, voz Neno, estilo da seção narracao; pausas internas ≤ 0,3–0,42 s; a pergunta com atempo 1,1 para caber em 45 s.
  1. "Every time Messi scores, he points to the sky." — 0,0–3,8 s (sobre a capa)
  2. "Here's who he's pointing at." — 4,25–5,54 s
  3. "Greatest celebration ever… or Ronaldo's Siuuu?" — 39,82–43,84 s (tempo da narração; 40,4–44,4 s no vídeo), 0,5 s de silêncio antes
- Emendadas a −3 dB na narração antiga (trecho 5,9–39,5 s de "Rosario, Argentina" a "Every goal.") → `animador/lote3/narr/narr_messi.wav`; a antiga fica em `narr/antigas/`. segs.json/textos.json atualizados.
- Conferido por transcrição automática do mp4: todas as 16 falas na ordem certa, sem sobreposição e sem sobra das falas antigas.
- Som: `som.py` = modelo do Messi com a narração emendada; N=1080. A torcida saiu sintética: as gravações da Mixkit não estão no repositório e o site estava bloqueado nesta máquina.

## Revisão automática
```
quadros 1080 (N=1080) · diferença último×primeiro: 27.31
1080 quadros a 24 fps · trechos mortos fora de hold: 0
```

## Checklist do brief 05/12
1. O primeiro frame tem um único elemento grande que conta a história sem spoiler? — **sim (Messi de costas, MESSI 10, apontando para o céu; não diz para quem)**
2. Dá para saber quem é a estrela sem ler o título? — **sim ("MESSI" grande no texto e nas costas)**
3. Há alguém que tinha certeza, ou que perdeu o momento (ironia)? — **sim (a avó nunca o viu virar profissional)**
4. O título fica sem número no início e, se houver megastar, ela está nos 3 primeiros termos? — **sim ("Why Messi…")**
5. Os 2 primeiros segundos têm a contradição falada? — **sim ("Every time Messi scores, he points to the sky." começa no quadro 2, sobre a capa "WHO IS MESSI POINTING AT?")**
6. O vídeo termina com uma pergunta de 2 opções, na tela e na fala? — **sim (escrita a partir de 40,2 s e falada de 40,4 a 44,4 s)**
7. A capa é diferente das últimas 5? — **sim (a primeira capa de costas sob céu estrelado; Neymar usa camisa amarela sem corpo)**

Resultado: 7/7 sim, sem P0. Pronto para 07/12 11:00 UTC, com a aprovação do dono.

# Critérios de aprovação da animação — v2 (06/12/2026)

**Autor:** animador-lote3 (animador do canal). Ferramenta de controle de qualidade do próprio animador; não há revisor externo desde 06/12 18:00.
**Espelho:** `radar_config.criterios_animacao` (Supabase), mesma versão.
**Motivo da v1:**
- primeira versão com faixas medidas;
- calibrada nos 9 vídeos publicados;
- calibrada também nos dois vídeos reprovados em 06/12: Messi v7, com tremor, papel sépia e bonecos na arquibancada, e Del Piero v8, com tremor leve e cor lavada.

**Motivo da v2:** nota do dono no Messi v8 ("bola e cenário pobres"); entram os critérios 19 e 20.

Toda mudança gera v3, v4…, com data e motivo. Só o animador-lote3 muda critério, com data e motivo.

## Ferramentas de medida (todas em `referencia/ferramentas/`)

| ferramenta | uso | o que mede |
|---|---|---|
| `qa_video.py` | `python3 qa_video.py video.mp4 --holds "a-b,c-d" --json` | formato, duração, LUFS, pico, tremor, pico período-3, quadros mortos fora dos holds, movimento no 1º segundo, saturação e luminância, tamanho em MB |
| `torcida_qa.py` | `python3 torcida_qa.py video.mp4 <segundo> <y0> <y1>` | luminância, escuro_p20 e saturação da faixa da arquibancada num quadro de estádio |
| `medir_tremor_periodo3.py` | igual ao `qa_video.py` (só o tremor) | pico período-3 |
| `animador/lote3/tools/revisar.py` | folha de contato e quadros mortos com gráfico | conferência visual |

Os holds vêm do próprio módulo, em segundos:

```
python3 -c "import json;d=json.load(open('<pasta>/tl.json'));print(','.join(f'{a/24:.2f}-{b/24:.2f}' for a,b in d['HOLDS']))"
```

## Faixas medidas nos publicados (base da calibração)

| vídeo | views (YT+TT, 06/12) | pico per.3 | luma mediana | sat média | mov. 1º s | MB |
|---|---|---|---|---|---|---|
| manutd99-elevador v10 | 3.181 | 0,1 | 0,333 | 0,395 | 18,4 | 18,8 |
| dortmund-bellingham v2 | 1.448 | 0,1 | 0,205 | 0,444 | 9,1 | 13,1 |
| croacia98-suker v4 | 1.268 | 0,0 | 0,278 | 0,443 | 3,2 | 10,5 |
| portugal2004-mesmo-time v9 | 1.059 | 0,1 | 0,307 | 0,549 | 13,3 | 26,9 |
| dortmund-camisetas v9 | 846 | 0,0 | 0,299 | 0,509 | 10,7 | 21,5 |
| manutd-ronaldo v2 | 619 | 0,3 | 0,303 | 0,475 | 4,7 | 13,7 |
| barca-messi v3 | 470 | 0,5 | 0,309 | 0,421 | 15,4 | 10,3 |
| polonia-lewandowski v2 | 410 | 0,7 | 0,334 | 0,513 | 1,8 | 7,2 |
| leicester-vardy v3 | 206 | 0,3 | 0,339 | 0,530 | 11,8 | 14,0 |
| **reprovado:** messi v7 (rotina) | — | **20,6** | **0,749** | 0,461 | 4,0 | 30,4 |
| **reprovado:** delpiero v8 (rotina) | — | **1,4** | 0,345 | **0,291** | 12,4 | 29,9 |
| **modelo aprovado:** messi v9 | — | 0,3 | 0,316 | 0,527 | 4,0 | 12,6 |

Arquibancada (`torcida_qa.py`, faixa da arquibancada; `escuro_p20` = luminância do 20º percentil, ou seja, o fundo escuro entre os pontinhos):

| quadro | escuro_p20 | luma |
|---|---|---|
| publicados: united99 4,5 s · dortmund 2 s · portugal 16,5 s | 0,04–0,08 | 0,23–0,29 |
| reprovado: messi v7 37,5 s, com bonecos e papel | 0,27 | 0,47 |
| modelo: messi v9 39,5 s | 0,114 | 0,368 |

A saturação não entra na faixa: time de camisa branca (Real Madrid) dá pontinhos brancos, que é o certo.

## Critérios

**Regra de decisão:**
- qualquer **P0** fora da faixa = REPROVADO;
- **P1** fora da faixa = REPROVADO, salvo exceção escrita e justificada nas notas da content_queue;
- **P2** vira nota.

| # | critério | como medir | faixa aprovada | peso | referência |
|---|---|---|---|---|---|
| 1 | **Tremor de traço** | `qa_video.py` → `pico_periodo3` | **≤ 1,0** (publicados 0,0–0,7) | P0 | qualquer publicado |
| 2 | **Sem papel, sépia ou véu** | `qa_video.py` → `luma_mediana` | **≤ 0,40** (publicados 0,21–0,34) | P0 | `exemplos/quadros/ERRADO_messi_v7_sepia_papel_doodle.jpg` |
| 3 | **Cor da marca (não lavada)** | `qa_video.py` → `sat_media` | **≥ 0,38** (publicados 0,40–0,55). Exceção (justificar nas notas): confronto entre times de camisa branca ou preta (ex.: Juventus × Real Madrid) aceita ≥ 0,30, se o critério 2 passar | P1 | `exemplos/quadros/ref_campo_croacia.jpg` |
| 4 | **Arquibancada no estilo publicado** | (a) render com `FM_SEM_BONECOS=1` (padrão do `render3.sh`) e nenhuma chamada ativa a `fans()` no módulo; (b) `torcida_qa.py` num quadro de estádio **fora de flash de gol**, faixa da arquibancada | (a) zero bonecos; (b) **escuro_p20 ≤ 0,12 e luma ≤ 0,42**. Exceção v2.1: torcida de camisa amarela ou branca aceita luma até 0,50 se escuro_p20 ≤ 0,12 (ex.: Brasil no Neymar v3, luma 0,46) | P0 | `ref_arquibancada_united99.jpg`, `ref_arquibancada_portugal.jpg`, `ref_arquibancada_dortmund.jpg`; errado: `ERRADO_messi_v7_bonecos_na_arquibancada.jpg` |
| 5 | **Personagem fiel à folha** | folha frente/costas/lado do personagem no Figma (página "Personagens — Folhas") contra 3 quadros do vídeo, lado a lado a 360 px | mesmas cores de pele, cabelo e camisa; mesmo número e nome; sem escudo ou patrocinador | P0 | Figma `sRQqTxSmdNDziuggdQmkcv` |
| 6 | **Adulto parece adulto** | `build` no módulo (grep `build:`) | **head 0.8 · arm 1.2 · sx 1.16 · sy 1.22 · adult 1** (criança: só `head` ≥ 0.95, sem `adult`) | P0 | `ref_personagem_adulto_united99.jpg` |
| 7 | **Formato** | `qa_video.py` → `formato` | **1080x1920@24** | P0 | — |
| 8 | **Duração** | `qa_video.py` → `duracao_s` | principal **35–45 s**; leve **15–20 s** (brief 05/12) | P0 | — |
| 9 | **Quadros mortos** | `qa_video.py` → `mortos_fora_hold` (diff < 0,25 em 270×480 por ≥ 0,5 s) | **0 trechos** (publicados 0–1) | P1 | — |
| 10 | **Movimento no 1º segundo** | `qa_video.py` → `movimento_1s` | **≥ 1,5** (publicados 1,8–18,4) | P1 | `ref_quadro0_dortmund_camisetas.jpg` |
| 11 | **Quadro 0 = capa** | quadro 0 a 360 px | gancho escrito legível + personagem/rosto; nunca preto ou só logo | P1 | `exemplos/quadros/*_folha.jpg` (1º quadro de cada) |
| 12 | **Legenda no estilo do canal** | 3 quadros com legenda, a 360 px | Barlow Condensed ExtraBold Italic; branco `#f4f4f0` com palavra-chave em limão `#b8f135`; **sem caixa ou retângulo** atrás; x 120–888; y 288–1248 (legenda de fala com linha de base em y ≈ 362); tamanho ≥ 72 px; texto igual ao roteiro | P1 | `ref_legenda_e_luz_croacia.jpg` |
| 13 | **Pergunta final** | últimos 3 s | 2 opções, falada e escrita, parada ≥ 58 quadros; último quadro casa com o 1º (loop) | P1 | — |
| 14 | **Tamanho do arquivo** | `qa_video.py` → `mb` | **< 50 MB** (publicados 7–27); padrão `CRF=22`; se passar, `CRF=24 bash render3.sh …` | P1 | — |
| 15 | **Sem marca de terceiros** | folha de contato | sem escudo de clube, logo de competição, patrocinador ou imagem de transmissão | P0 | checklist de publicação |
| 16 | **Loudness** | `qa_video.py` → `lufs`, `pico_db` | **−16 a −13 LUFS** (publicados −14,3 a −15,9); pico ≤ −0,5 dB | P2 | — |
| 17 | **Ritmo** | `qa_video.py` → `plano_max_s` (aproximado: só conta como corte diff ≥ 15; troca entre planos parecidos não conta, então confirme na folha de contato) | plano sem corte ≤ 8 s, fora dos holds (publicados 3,7–6,6; Barça 10,8) | P2 | — |
| 18 | **Cartela (data, placar)** | duração na timeline | 1,0–1,5 s parada, depois corta | P2 | — |
| 19 | **Bola com detalhe** | o módulo usa `bola()` de `rig/v3_messi.mjs` (gomos, costuras, sombra, brilho, sombra no chão); conferir 1 quadro a 540 px | raio ≈ 57 × escala do personagem, ±10% (s 0,52 → 30 px; s 0,72 → 41 px; s 0,95 → 54 px); achatamento 0,84 no contato do chute; rastro só em voo rápido | P1 | `videos/13-messi/messi_v9_bola_e_cenario.png` |
| 20 | **Cenário em camadas** | folha de contato a 360 px, contando as camadas por plano | ≥ 3 camadas: fundo (construções ou árvores com luzes, ou arquibancada), meio (refletores, muro, alambrado, placas) e chão com faixas em perspectiva e detalhes (cal, terra, tufos). Nunca céu liso + grama lisa | P1 | `videos/13-messi/football-mythos_messi_v9.mp4` (`pitch()`, `street()` e o estádio do `shStill`) |

## Notas de revisão

Formato obrigatório, um item por linha:

```
critério · medido · esperado · mudança exata
```

Exemplo real (Messi v7, 06/12):

```
1 tremor · pico_periodo3 20,6 · ≤ 1,0 · renderizar com FM_SEM_DOODLE=1 (padrão do render3.sh) e tirar doodle() dos planos de Rosario
```

Uma nota que não diga o número medido, a faixa e o que mudar no código não vale. "Ficou estranho" não é nota.

## Histórico

- **v0** (06/12 08:06): vazio.
- **v1** (06/12): 18 critérios medidos.
- **v2.1** (06/12 19:15): exceção de luma no critério 4b para torcida amarela ou branca (o escuro_p20 é quem detecta papel ou véu).
- **v2** (06/12 17:05): entram o 19 (bola) e o 20 (cenário em camadas), depois da nota do dono no Messi v8: "bola e cenário pobres, bola muito pequena e sem detalhes".

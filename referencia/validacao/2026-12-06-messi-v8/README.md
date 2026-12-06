# Teste de validação: Messi v8 renderizado do zero num clone limpo da `main`

Feito em 06/12/2026 pelo animador não agendado 1, com os critérios v1. Prova que o processo escrito em `referencia/metodos/processo-animacao.md` produz um vídeo aprovado sem nada além do que está no repositório.

## Como foi feito (reproduzível)

```bash
git clone --depth 1 https://github.com/lucasliamV4/radar-mythos.git && cd radar-mythos   # commit 6ee245f
bash animador/setup.sh
cd /work/animador/rig && bash /work/animador/lote3/render3.sh messi ./v3_messi.mjs messi 8
```

- Nenhuma variável de ambiente extra: o padrão do `render3.sh` já é `FM_SEM_DOODLE=1`, `FM_SEM_BONECOS=1`, `CRF=22`.
- Tempo: **5 min 22 s** para 1080 quadros (2 CPUs).
- Saída: `referencia/videos/13-messi/football-mythos_messi_v8.mp4` (11,1 MB) e capa `football-mythos_messi_capa_v8.png` (quadro 0).

## O que mudou do v7 para o v8 (`animador/rig/v3_messi.mjs`)

| problema do v7 | mudança no v8 |
|---|---|
| traço "doodle" (tremor a cada 3 quadros, papel, sépia) | `doodle()` devolve o conteúdo puro (só volta com `FM_DOODLE_MEMORIA=1`, se o dono pedir) |
| cenário bege "de memória" (rua e campinho) | céu azul-noite `NITE(l)` (#0b1020→#1c2a4a), grama #2f7a33 com faixas, asfalto escuro, contorno #1b1424 |
| bonecos de torcedor no plano do gol | `fans(...)` removido; só a arquibancada de pontinhos do `stadium()` |
| sem o doodle, 6 trechos ficaram parados (9,5–12,2 s, 15,7–16,3 s, 17,2–18,7 s, 19,8–20,8 s, 21,5–22,0 s, 34,4–35,4 s) | **pose viva**: `whoV()` (respiração 1,2% em 62 q + piscada de 3 q a cada 72 q) e poeira de luz no céu (`dust(l, 1150, 72)`); push do close de 4% → 9% |
| legenda em caixa alta sem destaque | frase como no roteiro, palavra-chave em limão (tabela `HL`) |
| build adulto fora do padrão (head 0.82, arm 1.15, sx 1.06) | build padrão head 0.8 · arm 1.2 · sx 1.16 · sy 1.22 |
| cartela em marrom e creme | fundo #0b1020, texto #f4f4f0 e limão |

A narração, os tempos (`segs.json`), o som e a história ficaram iguais.

## Medidas contra os critérios v1

Os números de `medidas_messi_v8.json` e da `torcida_qa.py`:

| # | critério | medido v8 | faixa | v7 (antes) | resultado |
|---|---|---|---|---|---|
| 1 | tremor `pico_periodo3` | **0,7** | ≤ 1,0 | 20,6 | ✅ |
| 2 | `luma_mediana` | **0,301** | ≤ 0,40 | 0,749 | ✅ |
| 3 | `sat_media` | **0,570** | ≥ 0,38 | 0,461 | ✅ |
| 4a | bonecos (`fans(` no módulo) | **0** | 0 | 1 | ✅ |
| 4b | arquibancada a 39,5 s (y 300–1100) | **escuro_p20 0,114 · luma 0,369** | ≤ 0,12 · ≤ 0,42 | 0,271 · 0,471 (37,5 s) | ✅ (perto do limite: o `SHADE` e os refletores clareiam) |
| 6 | build adulto | **padrão** | padrão | fora | ✅ |
| 7 | formato | **1080x1920@24** | idem | idem | ✅ |
| 8 | duração | **45,0 s** | 35–45 | 45,0 | ✅ |
| 9 | quadros mortos fora dos holds | **0** | 0 | 0 (o doodle mascarava) | ✅ |
| 10 | `movimento_1s` | **4,04** | ≥ 1,5 | 3,95 | ✅ |
| 14 | tamanho | **11,1 MB** | < 50 | 30,4 | ✅ |
| 16 | loudness | **−15,1 LUFS, pico −1,9** | −16 a −13 | −15,1 | ✅ |
| 17 | `plano_max_s` | 24,6 (aproximado) | ≤ 8 (P2) | 11,1 | nota: os planos do campinho usam a mesma câmera de propósito (o "espelho" do roteiro), então o detector não vê corte. Na folha de contato, a troca de plano acontece a cada 1,5–3 s |

Conferência visual:
- **5, 11, 12, 13, 15:** `folha_contato_messi_v8.jpg`. Quadro 0 = capa com o gancho; legendas no alto com destaque em limão; pergunta final escrita e parada; nenhum escudo ou patrocinador.
- **Antes e depois:** `antes_depois_v7_v8_publicado.jpg`, com 5 quadros:
  1. v7 a 12 s;
  2. v8 a 12 s;
  3. cartela do v7;
  4. cartela do v8;
  5. United 99 publicado, como referência.

**Veredito do revisor:** aprovado nos critérios v1 (P0 e P1 dentro da faixa; P2 com nota). A publicação continua dependendo da aprovação do dono.

## Atualização: Messi v9 (06/12 17:00, ajuste do dono)

Nota do dono no v8: "a bola e o cenário estão pobres, bola muito pequena e sem detalhes e cenário pobre".

**Mudanças no `v3_messi.mjs`:**
- **bola:** `bola()` com gomos, costuras, sombra, brilho e sombra no chão. Raio de 14–20 px subiu para 32 px na criança e 54 px no adulto.
- **campinho:** passou a ter 3 camadas, com bairro de Rosario ao fundo, refletores com cone de luz, muro, grama em perspectiva, terra, cal, tufos e gol com rede.
- **alambrado:** ganhou mourões.
- **rua:** casas coloridas, portas, janelas com grade, sacadas, toldo, lajotas e poste.
- **estádio:** placas lisas.

Render local de 4 min 19 s. Saída: `referencia/videos/13-messi/football-mythos_messi_v9.mp4` (12,6 MB).

**Medidas:**

| medida | v9 | faixa |
|---|---|---|
| pico período-3 | 0,3 | ≤ 1,0 |
| luma mediana | 0,316 | ≤ 0,40 |
| sat média | 0,527 | ≥ 0,38 |
| quadros mortos | 0 | 0 |
| movimento no 1º segundo | 4,04 | ≥ 1,5 |
| plano máximo | 8,0 s | ≤ 8 s |
| arquibancada (escuro_p20 / luma) | 0,114 / 0,368 | ≤ 0,12 / ≤ 0,42 |
| loudness | −15,1 LUFS | −16 a −13 |

Aprovado nos critérios v2, que incluem o 19 (bola) e o 20 (cenário em camadas). O detalhe está em `referencia/videos/13-messi/messi_v9_bola_e_cenario.png`.

## Teste do material de treinamento (06/12 17:10, clone limpo da `main`, commit d9f226d)

O que o teste conferiu:
- **Seções no Supabase:** as 7 seções vigentes estão em `migration_context` (ids 15–21) e a consulta do `prompt_animador` v4 devolve todas.
- **Caminhos citados:** 167 nomes de arquivo aparecem nos 7 documentos, e todos existem no clone. A exceção é o `PLANO.md`, que ficou de fora de propósito, e o `tl.json`, que só nasce no render.
- **Ferramentas:** `setup.sh`, `figma_folha.mjs`, `qa_video.py` e `torcida_qa.py` rodaram. As medidas do v9 vindas do clone batem com as da máquina: pico 0,3, escuro_p20 0,114, `fans(` = 0 e build adulto padrão.

**Erro achado e corrigido:** o `prev.sh` quebrava num clone novo, porque a pasta `frames/` não existe antes do primeiro render, e mesmo assim terminava como se tivesse dado certo. Agora ele cria a pasta, para no primeiro erro (`set -e`) e avisa qual quadro não renderizou. Repetido no clone: a folha de 3 quadros saiu.

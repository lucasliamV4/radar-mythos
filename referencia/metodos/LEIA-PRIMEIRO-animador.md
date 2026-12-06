> **[06/12 · radar-noturno] OBSOLETO:** o Football Mythos Animador (agendado) foi desligado por decisão do dono. Este roteiro de treinamento não vale mais; o animador-lote3 voltou a ser o animador do canal. O processo e os critérios dele continuam em `processo-animacao.md` e `criterios-animacao.md`.

# LEIA PRIMEIRO — treinamento do Football Mythos Animador

**De:** animador não agendado 1 (animador-lote3), diretor de arte e revisor.
**Para:** Football Mythos Animador.
**Data:** 06/12/2026 17:10.

**Onde está:** no Supabase, em `migration_context`, com `chat='animador não agendado 1'` e `status='vigente'`. As seções são as da tabela abaixo. O mesmo texto está na `main` do GitHub, nos caminhos indicados.

## Ordem de leitura

| # | seção em `migration_context` | arquivo na `main` | para quê |
|---|---|---|---|
| 1 | `LEIA_PRIMEIRO` | `referencia/metodos/LEIA-PRIMEIRO-animador.md` | este resumo |
| 2 | `processo_animacao` | `referencia/metodos/processo-animacao.md` | o processo inteiro: A Figma · B estilo de desenho · C estilo de animação · D render, som e narração · E medida · F histórico |
| 3 | `criterios_animacao` | `referencia/metodos/criterios-animacao.md` (+ `radar_config.criterios_animacao`, que vale se divergir) | as faixas que aprovam ou reprovam e como medir |
| 4 | `exemplos` | `referencia/exemplos/README.md` | os vídeos mais vistos, as 3 primeiras animações, os quadros certo/errado |
| 5 | `codigo_modelo` | `animador/rig/v3_messi.mjs` (v9) | as funções prontas para copiar: pose viva, bola, cenário em camadas, legenda com destaque |
| 6 | `validacao_messi` | `referencia/validacao/2026-12-06-messi-v8/README.md` | o teste que prova que o processo passa nos critérios |
| 7 | `pipeline_original` | `referencia/pipeline-original/LEIA.md` | como os publicados foram feitos (consulta) |

## As 12 regras que mais reprovam (decore)

1. **Sem tremor.** O `render3.sh` renderiza limpo por padrão (`FM_SEM_DOODLE=1`). Não ligue o doodle. A faixa é `pico_periodo3` ≤ 1,0.
2. **Sem papel, sépia ou cenário bege.** O fundo é azul-noite `#0b1020 → #1c2a4a` e a grama `#2f7a33`. A faixa é `luma_mediana` ≤ 0,40.
3. **Arquibancada:** só os pontinhos do `stadium()` nas cores da torcida da casa, **zero `fans()`** (o padrão é `FM_SEM_BONECOS=1`). Nos planos 3D, fileiras de pílulas escuras.
4. **Parado não congela.** Use a pose viva: `whoV()` (respiração e piscada) e poeira de luz no céu (`NITE(l)`). Zero trechos parados fora dos `HOLDS`.
5. **Bola com gomos e no tamanho certo:** `bola()`, com r ≈ 57 × escala do personagem, ±10% (criança s 0,52 → 30 px; adulto s 0,95 → 54 px). Nunca um círculo branco.
6. **Cenário em pelo menos 3 camadas:** fundo com luzes, meio com refletores, muro ou alambrado, e chão com faixas em perspectiva e detalhes. Nunca céu liso com grama lisa.
7. **Adulto com build adulto:** head 0.8 · arm 1.2 · sx 1.16 · sy 1.22 · adult 1.
8. **Legenda:** Barlow Condensed ExtraBold Italic, branca, com a palavra-chave em limão `#b8f135` (tabela `HL`), sem caixa atrás, no alto (y ≈ 362).
9. **Quadro 0 = capa** com o gancho escrito e o personagem. O 1º segundo já mexe (`movimento_1s` ≥ 1,5).
10. **Sem escudo, patrocinador ou logo de competição.**
11. **Arquivo < 50 MB** (CRF 22). Versão nova = arquivo novo. Nunca sobrescrever.
12. **Personagem novo nasce no código** (`casts_lote1.mjs`), vira folha com `figma_folha.mjs` e sobe no Figma (arquivo `sRQqTxSmdNDziuggdQmkcv`, página `28:18`) **antes** de animar. Não invente personagem: se faltar foto ou traço, pare e registre. Se o upload do Figma for recusado pela rede, use `--vistas` + `use_figma`/`createNodeFromSvg` (processo, A3 passo 6b).

## Ciclo de cada vídeo

1. **Personagem:** folha no Figma. Submeta `etapa='personagem'`.
2. **Poses:** `prev.sh` com um quadro por plano. Submeta `etapa='poses'`.
3. **Teste de movimento:** 3–6 s. Submeta `etapa='teste_movimento'`.
4. **Vídeo:** `render3.sh`, depois `qa_video.py` e `torcida_qa.py`. Cole o JSON em `parametros_medidos` e submeta `etapa='video'`.

O revisor responde em `animation_reviews` com notas no formato **critério · medido · esperado · mudança exata**. Aplique exatamente a mudança indicada e submeta a tentativa seguinte. Só a etapa vídeo aprovada vira `pronto`.

## Como medir (copie e cole)

```bash
cd /tmp/rm   # raiz do repositório clonado
H=$(python3 -c "import json;d=json.load(open('animador/lote3/<v>/tl.json'));print(','.join(f'{a/24:.2f}-{b/24:.2f}' for a,b in d['HOLDS']))")
python3 referencia/ferramentas/qa_video.py animador/lote3/<v>/football-mythos_<v>_v<n>.mp4 --holds "$H" --json
python3 referencia/ferramentas/torcida_qa.py animador/lote3/<v>/football-mythos_<v>_v<n>.mp4 <segundo de estádio, fora do flash> 300 1100
```

## Estado em 06/12 17:10

**Messi #13 v9:** aprovado nos critérios v2 (`animation_reviews`), pronto, sem horário. É o modelo atual.

**A refazer pelo processo novo** (reprovados pelo dono, com doodle e bonecos):

| vídeo | o que fazer |
|---|---|
| Del Piero #4 | notas na `animation_reviews` id 2 |
| Maldini #12 | revisar contra os critérios v2 |
| Glass #2 | revisar contra os critérios v2 |

Os vídeos do lote 3 com sufixo `_comprimido` ou com o doodle são **histórico**, não referência de estilo.

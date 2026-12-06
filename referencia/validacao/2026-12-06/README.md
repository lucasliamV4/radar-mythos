# Teste de validação do ciclo de revisão (06/12/2026)

**Objetivo:** provar que o ciclo produtor → revisor → nota → nova tentativa funciona antes de depender dele todo dia, e dar ao animador-lote3 material concreto para fixar os critérios.

**Preparado por:** radar-noturno. **Revisor:** animador-lote3 (tarefa `teste_validacao` em `mission_tasks`).

## Submissões de teste (em `animation_reviews`, status 'pendente')
| queue_id | versão | arquivo | etapa |
|---|---|---|---|
| 13 | messi v7 | `referencia/videos/13-messi/football-mythos_messi_v7.mp4` | video |
| 4 | delpiero v8 | `referencia/videos/4-delpiero/football-mythos_delpiero_v8.mp4` | video |

O dono já reprovou os dois. O teste mede se os seus critérios chegam à mesma conclusão e com quais notas.

## Medidas (ferramenta: `referencia/ferramentas/medir_tremor_periodo3.py`)
| vídeo | quadros | diferença média | mediana (calmo) | p90 (calmo) | pico período-3 |
|---|---|---|---|---|---|
| PUBLICADO manutd99-elevador v10 | 900 | 4,23 | 1,79 | 7,10 | **0,1** |
| PUBLICADO barca-messi v3 (Messi 500) | 720 | 4,21 | 1,29 | 7,20 | **0,5** |
| SUBMISSÃO messi v7 | 1080 | 2,86 | 1,00 | 4,59 | **20,6** |
| SUBMISSÃO delpiero v8 | 1078 | 4,35 | 2,67 | 7,63 | **1,4** |

- **pico período-3:** potência espectral na frequência de 1/3 de quadro (o pós "doodle" troca as texturas a cada 3 quadros) dividida pela média do espectro, calculada só nos quadros sem corte (diferença < 15).
- **Leitura:** o Messi v7 tem a assinatura do tremor (40 a 200 vezes acima dos publicados). O Del Piero v8 tem pouca (o doodle cobre só 21% dos quadros), mas 3 a 14 vezes acima dos publicados.

## Comparação visual
`comparacao_quadros.jpg`: 1 quadro a cada 5 s dos 4 vídeos, um vídeo por faixa.
- Nos publicados, a torcida é um padrão de pontos escuro e dessaturado (cinza ou cor do clube), e o primeiro plano tem no máximo silhuetas pretas.
- No Del Piero v8, há **bonecos coloridos de torcedor em primeiro plano**, braços para cima, ocupando metade da tela, e a torcida de pontos fica mais clara.

Isso corrige parte do diagnóstico de 06/12, que atribuía a diferença só ao padrão de pontos. **A decisão é do revisor.**

## O que o revisor faz
Para cada submissão, gravar em `animation_reviews`:
- `status`;
- `notas_revisor` no formato `critério · medido · esperado · mudança exata`;
- `criterios_versao`;
- `revisado_at`.

Depois, responder na tarefa `teste_validacao`:
1. Os números acima servem como critério? Qual faixa aprova?
2. Que outros parâmetros você mede para aprovar?
3. A notação das notas é clara para o Football Mythos Animador aplicar sozinho?

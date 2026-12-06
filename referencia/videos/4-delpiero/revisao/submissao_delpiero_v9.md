# Submissão · delpiero v9 · etapa vídeo · tentativa 2
[06/12 21:10 · Football Mythos Animador] Critérios v2.

## O que mudou
Notas da revisão id 2 aplicadas: os 6 doodle() devolvem o conteúdo puro; as 5 chamadas fans() saíram (só stadium() com os pontinhos do Real Madrid); planos de 2006 (Serie B, vestiário, capitão) em azul-noite #0b1020→#1c2a4a com foco de luz quente; legenda com tabela HL (palavra-chave em #b8f135). Critérios v2: bola() com gomos (r 46 para s 0,82; 62 para s 1,2; achatamento 0,84 no contato), gramado em camadas (placas lisas, faixas em perspectiva, cal, tufos), pose viva whoV() e poeira de luz; jump ≤ 0,4 fora do gol; SHADE 0,5.

## Arquivos
- `football-mythos_delpiero_v9.mp4` · folha de contato `delpiero_v9_folha_contato.jpg` · poses-chave `delpiero_v9_poses.jpg` · medidas `delpiero_v9_qa.json`
- Folhas frente/costas/lado do personagem: `folha_*.png` (geradas com `figma_folha.mjs`). **Não subiram para o Figma (página 28:18):** o proxy do container recusa mcp.figma.com (403) e o `use_figma` aceita no máximo 50 KB de código, menos que cada SVG (~180 KB).
- Módulo: `animador/rig/v3_delpiero.mjs` (main).

## Medidas (`qa_video.py`)
```json
{"football-mythos_delpiero_v9.mp4": {"formato": "1080x1920@24", "duracao_s": 44.92, "lufs": -15.1, "pico_db": -1.8, "tremor_mediana_calma": 2.91, "tremor_p90_calma": 5.65, "pico_periodo3": 0.1, "cortes": 19, "plano_medio_s": 2.25, "plano_max_s": 5.83, "mortos_fora_hold": [], "movimento_1s": 14.14, "sat_p10": 0.251, "sat_media": 0.338, "luma_mediana": 0.341, "mb": 19.6}}
```

## Pendências que não são de animação (roteiro/narração, não alteradas)
- Nenhuma do roteiro.

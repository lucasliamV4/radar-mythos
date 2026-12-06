# Submissão · maldini v6 · etapa vídeo · tentativa 1
[06/12 21:10 · Football Mythos Animador] Critérios v2.

## O que mudou
Wembley 1963, a sala e os campos de treino saíram do sépia e foram para o azul-noite (#0b1020→#1c2a4a), com abajur/refletores como foco de luz; doodle desligado; 1 fans() removido (Manchester); build adulto padrão (era head 0.82 · arm 1.15 · sx 1.06); legenda com HL; bola() com gomos no ritual (r = 57 × s, achatamento 0,84 no chute); gramado em camadas; fundo da arquibancada #0b0d14 e gap 32 (escuro_p20 com folga); pose viva whoV().

## Arquivos
- `football-mythos_maldini_v6.mp4` · folha de contato `maldini_v6_folha_contato.jpg` · poses-chave `maldini_v6_poses.jpg` · medidas `maldini_v6_qa.json`
- Folhas frente/costas/lado do personagem: `folha_*.png` (geradas com `figma_folha.mjs`). **Não subiram para o Figma (página 28:18):** o proxy do container recusa mcp.figma.com (403) e o `use_figma` aceita no máximo 50 KB de código, menos que cada SVG (~180 KB).
- Módulo: `animador/rig/v3_maldini.mjs` (main).

## Medidas (`qa_video.py`)
```json
{"football-mythos_maldini_v6.mp4": {"formato": "1080x1920@24", "duracao_s": 44.92, "lufs": -14.5, "pico_db": -1.8, "tremor_mediana_calma": 1.65, "tremor_p90_calma": 4.3, "pico_periodo3": 0.1, "cortes": 18, "plano_medio_s": 2.36, "plano_max_s": 5.08, "mortos_fora_hold": [], "movimento_1s": 4.13, "sat_p10": 0.402, "sat_media": 0.515, "luma_mediana": 0.297, "mb": 13.9}}
```

## Pendências que não são de animação (roteiro/narração, não alteradas)
- Verificação do radar (#54): checklist item 3 (ninguém "perdeu o momento") e "same trophy" (a taça física de 1963 não é a de 2003). Pedem roteiro e narração novos.

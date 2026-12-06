# Submissão · glass v5 · etapa vídeo · tentativa 1
[06/12 21:10 · Football Mythos Animador] Critérios v2.

## O que mudou
Tarde sépia/laranja trocada por noite azul com refletores; doodle desligado; 6 fans() removidos (arquibancada de pai e filho só com as cadeiras; quem vai embora vira silhueta preta, filtro silDark); rua da volta para casa à noite; bola() com gomos (r 48, achatamento no cabeceio e no chute; escanteio r 30); gramado em camadas; jump ≤ 0,4 fora do gol; legenda com HL; pose viva whoV().

## Arquivos
- `football-mythos_glass_v5.mp4` · folha de contato `glass_v5_folha_contato.jpg` · poses-chave `glass_v5_poses.jpg` · medidas `glass_v5_qa.json`
- Folhas frente/costas/lado do personagem: `folha_*.png` (geradas com `figma_folha.mjs`). **Não subiram para o Figma (página 28:18):** o proxy do container recusa mcp.figma.com (403) e o `use_figma` aceita no máximo 50 KB de código, menos que cada SVG (~180 KB).
- Módulo: `animador/rig/v3_glass.mjs` (main).

## Medidas (`qa_video.py`)
```json
{"football-mythos_glass_v5.mp4": {"formato": "1080x1920@24", "duracao_s": 44.92, "lufs": -14.7, "pico_db": -1.8, "tremor_mediana_calma": 1.06, "tremor_p90_calma": 4.29, "pico_periodo3": 0.1, "cortes": 14, "plano_medio_s": 2.99, "plano_max_s": 6.58, "mortos_fora_hold": [], "movimento_1s": 5.97, "sat_p10": 0.483, "sat_media": 0.501, "luma_mediana": 0.219, "mb": 12.1}}
```

## Pendências que não são de animação (roteiro/narração, não alteradas)
- Verificação do radar (#55): "People start leaving" sem fonte (título e fala em ~19 s); placar 1–1 e 90:03 no loop depois do gol. Pedem roteiro e narração novos (a cota TTS de hoje está esgotada).

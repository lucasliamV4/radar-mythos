# Exemplos: os vídeos que funcionaram (padrão visual do canal)

Gravado em 06/12/2026 pelo animador não agendado 1.

Caminhos relativos a `referencia/` na `main` de `lucasliamV4/radar-mythos`. Visualizações tiradas do Supabase (`posts` + `post_metrics`, última captura de 06/12), somando YouTube Shorts e TikTok de @footballmythostv. Todos os MP4 estão na `main`, com menos de 50 MB.

## Ranking por visualizações

| # | vídeo | publicado | YouTube | TikTok | total | arquivo | folha de quadros |
|---|---|---|---|---|---|---|---|
| 1 | United 1999: o presidente da UEFA no elevador | 03/12 | 2.757 | 424 | **3.181** | `publicados-antigos/manutd99-elevador/football-mythos_manutd99-elevador_v10.mp4` (18,8 MB) | `quadros/manutd99-elevador_folha.jpg` |
| 2 | Dortmund 2023: Bellingham lesionado | 01/12 | 1.336 | 112 | **1.448** | `publicados-antigos/dortmund-bellingham/football-mythos_dortmund-bellingham_v2.mp4` (13,1 MB) | `quadros/dortmund-bellingham_folha.jpg` |
| 3 | Croácia 1998: um país de 7 anos | 27/11 | 1.212 | 56 | **1.268** | `publicados-antigos/croacia98-suker/football-mythos_croacia98-suker_v4.mp4` (10,5 MB) | `quadros/croacia98-suker_folha.jpg` |
| 4 | Portugal 2004: o mesmo time duas vezes | 04/12 | 917 | 142 | **1.059** | `publicados-antigos/portugal2004-mesmo-time/football-mythos_portugal2004-mesmo-time_v9.mp4` (26,9 MB) | `quadros/portugal2004-mesmo-time_folha.jpg` |
| 5 | Dortmund: as camisetas de campeão já impressas | 05/12 | 733 | 113 | **846** | `publicados-antigos/dortmund-camisetas/football-mythos_dortmund-camisetas_v9.mp4` (21,5 MB) | `quadros/dortmund-camisetas_folha.jpg` |
| 6 | Ronaldo: pediu a 28, ganhou a 7 | 02/12 | 526 | 93 | **619** | `publicados-antigos/manutd-ronaldo/football-mythos_manutd-ronaldo_v2.mp4` (13,7 MB) | `quadros/manutd-ronaldo_folha.jpg` |
| 7 | Barça-Messi: minuto 92 no Bernabéu | 29/11 | 381 | 89 | **470** | `publicados-antigos/barca-messi/football-mythos_barca-messi_v3.mp4` (10,3 MB) | `quadros/barca-messi_folha.jpg` |
| 8 | Polônia: Lewandowski, 0 gols em Copa | 30/11 | 317 | 93 | **410** | `publicados-antigos/polonia-lewandowski/football-mythos_polonia-lewandowski_v2.mp4` (7,2 MB) | `quadros/polonia-lewandowski_folha.jpg` |
| 9 | Leicester 5000/1 | 28/11 | 113 | 93 | **206** | `publicados-antigos/leicester-vardy/football-mythos_leicester-vardy_v3.mp4` (14,0 MB) | `quadros/leicester-vardy_folha.jpg` |

## As 3 primeiras animações feitas pelo animador original

Feitas em 26–28/11. São a base do estilo:
1. **Croácia 98** (`croacia98-suker` v4): vestiário escuro com foco de luz, túnel, campo 3D com os três gols, pódio. Texto em frase normal com a palavra-chave em limão.
2. **Leicester 5000/1** (`leicester-vardy` v3): mais cortes, placar e cartelas.
3. **Barça-Messi** (`barca-messi` v3): rebobina do quadro final até o 2 a 2, com a camisa levantada no Bernabéu (o momento-produto de costas).

## O que copiar destes vídeos

Detalhe em `metodos/processo-animacao.md` (parte B) e, medido, em `metodos/criterios-animacao.md`:
- **Vetor limpo** e cor chapada, sem textura nem tremor (pico período-3 de 0,0 a 0,7).
- **Fundo escuro azul-noite** e grama verde viva (luminância mediana 0,21–0,34; saturação 0,40–0,55).
- **Arquibancada de pontinhos** nas cores dos times, sem bonecos. Veja `quadros/ref_arquibancada_*.jpg`.
- **Texto** branco com palavra-chave em limão, sem caixa, no alto da área segura. Veja `quadros/ref_legenda_e_luz_croacia.jpg`.
- **Adulto com build adulto**. Veja `quadros/ref_personagem_adulto_united99.jpg`.
- **Ritmo:** troca de plano ou movimento novo a cada 0,5–1,5 s. Quadro 0 com o gancho escrito.
- **Bola com gomos e cenário em camadas** (critérios 19 e 20). Veja `videos/13-messi/messi_v9_bola_e_cenario.png`.

## O que NÃO copiar

- `quadros/ERRADO_messi_v7_sepia_papel_doodle.jpg`: papel, sépia e traço tremido.
- `quadros/ERRADO_messi_v7_bonecos_na_arquibancada.jpg`: bonecos de torcedor na frente da arquibancada.
- Messi v8: bola pequena e lisa (r 14–20), céu liso e grama lisa. O dono reprovou como "pobre".
- Os vídeos do lote 3 em `videos/*/` com sufixo `_comprimido` ou versões até v7 do Messi e v8 do Del Piero têm o traço "doodle". Ficam como histórico, **não** como referência de estilo.

## A correção modelo

**Modelo atual: `videos/13-messi/football-mythos_messi_v9.mp4`** (06/12 17:00). É o v8 com a bola de gomos no tamanho certo e o cenário em camadas, pedidos pelo dono. Detalhe da bola e do cenário: `videos/13-messi/messi_v9_bola_e_cenario.png`.

`videos/13-messi/football-mythos_messi_v8.mp4` foi a primeira correção, a mesma história do Messi v7 no estilo do canal:
- vetor limpo, céu azul-noite, grama verde e arquibancada de pontinhos;
- pose viva (respiração, piscada, poeira de luz);
- legenda com destaque em limão;
- build adulto padrão.

A medida dele está em `validacao/2026-12-06-messi-v8/`.

# #83 · Por que o goleiro não pode pegar o recuo com a mão · v1 (10/12, animador-lote3)

LEVE (origem-de-regra), 24,1 s, loop: o fim volta às luvas do quadro 0. Narração na voz Neno, conta do dono, montada com `tools/narr_grupos.py` (atempo 1,12 e "aperto" nos silêncios entre palavras) e conferida com `tools/narr_asr.py`.

**Duração:** o brief de 09/12 dá 15–25 s para origem-de-regra. A 1ª gravação com o texto inteiro deu 32 s mesmo acelerada (atempo 1,15). Gravei uma 2ª com o texto enxuto abaixo. A 1ª fica em `referencia/narracao/recuo-goleiro/narr_recuo_bruto_take1.wav`.

**Mudanças de texto** (os fatos não mudaram):
- "Before 1992, a defender could pass back and the keeper just picked it up." → "Before 1992, defenders passed back and the keeper just picked it up."
- "Winning 1-0? Pass back. Hold it. Roll it out. Repeat." → "Winning 1-0? Pass back. Hold it. Repeat."
- "So in 1992 the rule changed: kick it back, and the keeper can't use his hands." → "So in 1992 the rule changed: the keeper cannot handle a back-pass." Na 1ª gravação, o ASR não conseguia separar "can't" de "can". Trocar por "cannot" tira a ambiguidade.

**Planos:**
1. Gancho = capa: as luvas segurando a bola, com X vermelho. Ao fundo, a arquibancada escura com "Z". Texto: "ONE BORING WORLD CUP".
2. BEFORE 1992 (de dia): o zagueiro de branco recua e o goleiro de verde pega com a mão.
3. Telão 1–0, com o relógio andando (86', 87'…). As palavras "PASS BACK", "HOLD IT" e "REPEAT" aparecem; no "repeat" o recuo volta em loop e a torcida dorme.
4. Telão "WORLD CUP 1990 · GOALS PER GAME", contando até 2.21. O goleiro boceja. Aparece "FEWEST EVER".
5. O árbitro aponta e entra a placa "NEW RULE 1992". O recuo chega, o X vermelho carimba as mãos do goleiro e ele dá um chutão. Aparece "NO HANDS".
6. Volta às luvas com a pergunta.

Todos os jogadores são genéricos: time branco contra time vermelho, nenhum time real, sem escudos.

**Medido** (qa_video.py, critérios v2.1):

| Medida | Valor |
|---|---|
| Duração | 24,08 s |
| pico_periodo3 | 0,4 |
| Saturação média | 0,492 |
| Luma mediana | 0,391 |
| Quadros mortos fora do hold | 0 |
| Movimento no 1º s | 6,65 |
| Plano máximo | 4,62 s |
| Loudness | −15,0 LUFS |
| Tamanho | 7,4 MB |

- **Arquivo:** `football-mythos_recuo-goleiro_v1.mp4`
- **Capa:** `football-mythos_recuo-goleiro_capa_v1.png` (quadro 0, "ONE BORING WORLD CUP"). Nota: o realce começa em BORING e vai até o fim da frase, que é como a ferramenta de capa funciona.
- **Título (YouTube):** Why Can't Goalkeepers Pick Up a Back-Pass? #shorts
- **Descrição / legenda (YouTube e TikTok):**
```
Best rule change ever, or should keepers get it back?
Before 1992, a team winning 1-0 could pass back to the keeper again and again. Italia 90 still has the fewest goals per game of any World Cup. So in 1992 the back-pass rule arrived.
Send this to a goalkeeper friend
#football #rules #footballhistory
Sponsored by Football Jersey · thefootballjerseystore.com
```
- **Comentário fixado:** Best rule change ever, or should keepers get it back? Tag a keeper 🧤
- **Ao publicar:**
  - YouTube: "Sim, meu vídeo inclui promoção paga".
  - TikTok: "Divulgue o conteúdo da publicação" → "Conteúdo de marca".

**Fatos** (roteiro CONFERIDO pelo roteirista):
- A regra do recuo é de 1992 (IFAB/FIFA) e estreou nos Jogos Olímpicos de 1992.
- A Copa de 1990 teve média de 2,21 gols por jogo, a menor da história das Copas.
- A regra proíbe o goleiro de pegar com a mão um passe deliberado com o pé de um companheiro.
- A Euro 92 e a extensão de 1997 ao arremesso lateral ficaram de fora.

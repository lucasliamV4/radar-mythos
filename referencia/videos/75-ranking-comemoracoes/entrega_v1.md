# #75 · Ranking: as 5 comemorações mais malucas · v1 (10/12, animador-lote3)

PRINCIPAL, formato ranking em contagem regressiva, 39,5 s, loop: o fim volta à bandeirinha do quadro 0.
- Narração na voz Neno, conta do dono, montada com `tools/narr_grupos.py` (atempo 1,1) e conferida com `tools/narr_asr.py`.
- Antes do #1 há 0,55 s de silêncio: a bandeirinha e o "#1" grande.

**Texto:** igual ao roteiro. A legenda tira o "Number X." porque o selo do ranking já mostra o número.

**Planos:**
0. **Gancho = capa:** bandeirinha de escanteio gigante em silhueta, fundo verde-escuro, holofote varrendo o gramado. Texto "CRAZIEST CELEBRATIONS. WAIT FOR #1", com o #1 em destaque.
1. **#5 Crouch, Inglaterra 2006 (estádio à noite):** o gol, depois a dança do robô. As poses mudam a cada 5 quadros, travadas. Palavra "ROBOT".
2. **#4 Klinsmann, 1994:** a torcida com plaquinhas de nota (9.5, 10, 9.8…), o gol e o mergulho de barriga no gramado. Palavra "ON PURPOSE".
3. **#3 Bebeto, Copa de 94:**
   - selo do bebê;
   - o gol;
   - ele e dois companheiros, de lado em fila, ninando o bebê que não está lá, com coraçõezinhos.
4. **#2 Tardelli, final de 82:** o gol e o close gritando, punhos fechados, com a câmera tremendo junto.
5. **#1 Milla, Itália 90:** o selo "38", o gol, a corrida à bandeirinha e a dança. Palavra "NEVER DONE IT BEFORE".
6. Volta à bandeirinha com a pergunta "AGREE WITH #1? MILLA… OR TARDELLI?".

Em cada item, o selo do ranking entra grande, com mola, e vai para o canto. Ninguém usa escudo ou logo. Só o protagonista de cada item é parecido; os outros são genéricos. Adversários e placares não aparecem, porque não são ditos.

**Medido** (qa_video.py, critérios v2.1):

| Medida | Valor |
|---|---|
| Duração | 39,5 s |
| pico_periodo3 | 0,1 |
| Saturação média | 0,512 |
| Luma mediana | 0,387 |
| Quadros mortos fora do hold | 0 |
| Movimento no 1º s | 6,3 |
| Plano máximo | 8,25 s (o #1 inteiro) |
| Loudness | −14,2 LUFS |
| Tamanho | 17,9 MB |

**O que a 1ª renderização corrigiu:**
- Havia 1,4 s parados no gancho e 0,5 s no silêncio antes do #1. Entraram o holofote varrendo, a bandeirinha balançando mais e uma aproximação no "#1".
- A luma estava em 0,401. Escureci 4% nos planos do meio.
- O selo cobria o rosto dos jogadores. Agora ele entra sobre a arquibancada.

**Entrega:**
- **Arquivo:** `football-mythos_ranking-comemoracoes_v1.mp4`
- **Capa:** `football-mythos_ranking-comemoracoes_capa_v1.png` (quadro 0, "CRAZIEST CELEBRATIONS. WAIT FOR #1")
- **Título (YouTube):** Craziest Goal Celebrations Ever, Ranked #shorts
- **Descrição / legenda (YouTube e TikTok):**
```
Agree with #1? Milla… or Tardelli?
5: Crouch's robot. 4: Klinsmann's dive. 3: Bebeto's baby rock. 2: Tardelli's scream. 1: Roger Milla, 38, dancing at the corner flag at Italia '90.
Send this to a World Cup fan
#football #worldcup #celebration
Sponsored by Football Jersey · thefootballjerseystore.com
```
- **Comentário fixado:** Agree with #1? Milla… or Tardelli? What would be your #1?
- **Ao publicar:**
  - YouTube: "Sim, meu vídeo inclui promoção paga".
  - TikTok: "Divulgue o conteúdo da publicação" → "Conteúdo de marca".

**Fatos** (roteiro CONFERIDO pelo roteirista; ver `fatos_verificar` do #75):
- Crouch fez a dança do robô pela Inglaterra em 2006. O adversário não é dito, porque as fontes divergem.
- Klinsmann estreou no futebol inglês em 1994, com torcedores levantando plaquinhas de nota. Ele marcou e comemorou mergulhando.
- O filho de Bebeto nasceu dois dias antes do jogo, na Copa de 94. Ele ninou com dois companheiros.
- Tardelli marcou na final da Copa de 1982 e comemorou gritando.
- Milla tinha 38 anos na Copa de 1990. Ele dançou na bandeirinha e disse que nunca tinha feito aquilo antes.

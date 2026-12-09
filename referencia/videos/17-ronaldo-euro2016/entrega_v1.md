# #17 · Ronaldo na final da Euro 2016 · v1 (09/12, animador-lote3)

PRINCIPAL, 39,2 s, loop: o fim volta ao close do quadro 0. Narração nova na voz Neno, conta do dono, montada com `tools/narr_grupos.py` (atempo 1,04) e conferida trecho a trecho com `tools/narr_asr.py`.

**Mudança de texto (1):** na última fala acrescentei "Were you watching?" depois da pergunta. O brief de 09/12 (seção 5, regra 5) pede esse convite à memória em pelo menos 1 vídeo por dia, e nenhum dos 4 roteiros de 10/12 trazia. A pergunta de 2 opções escrita na tela continua a do roteiro.

**Planos:**
1. Gancho = capa: close do Ronaldo chorando, mariposa no rosto, fundo azul-noite, "RONALDO: THE COACH?".
2. Estádio à noite com mariposas sob os refletores, telão POR – FRA "EURO 2016 · FINAL".
3. Ronaldo no túnel com a braçadeira.
4. Choque no joelho com um francês (de lado).
5. Close do joelho sendo enfaixado.
6. Placar 25'; ele de joelhos no gramado.
7. A braçadeira cai no gramado.
8. Close: a mariposa pousa no rosto.
9. Maca com dois médicos.
10. Prorrogação: ele grita e aponta ao lado do técnico.
11. Éder chuta de longe; zoom na bola; 0,5 s de silêncio; rede; "109' · 1–0".
12. Éder comemora.
13. Ronaldo pula chorando, a taça, CHAMPIONS.
14. Volta ao close e pergunta.

**Medido** (qa_video.py, critérios v2.1):

| Medida | Valor |
|---|---|
| Duração | 39,21 s |
| pico_periodo3 | 0,1 |
| Saturação média | 0,556 |
| Luma mediana | 0,34 |
| Quadros mortos fora do hold | 0 (1 trecho na braçadeira corrigido com câmera e grama ao vento) |
| Movimento no 1º s | 4,79 |
| Plano máximo | 4,5 s |
| Loudness | −15,4 LUFS |
| Tamanho | 16 MB |

Loudness: o encode padrão deu −16,1 LUFS, fora da faixa. Refiz o encode com loudnorm I=−12,5.

Último × primeiro quadro: 7,7.

- **Arquivo:** `football-mythos_ronaldo-euro2016_v1.mp4`
- **Capa:** `football-mythos_ronaldo-euro2016_capa_v1.png` (quadro 0, "RONALDO: THE COACH?")
- **Título (YouTube):** Ronaldo Left the Euro Final Crying. Then… 😳 #shorts
- **Descrição / legenda (YouTube e TikTok):**
```
Best captain ever, or too much? Were you watching?
Euro 2016 final in Paris: Ronaldo gets hurt early, leaves on a stretcher in tears at minute 25, then spends extra time on the touchline shouting at every player. A substitute scores from long range in minute 109. Portugal are champions.
#ronaldo #euro2016 #portugal
Sponsored by Football Jersey · thefootballjerseystore.com
```
- **Comentário fixado:** Best captain ever, or too much? Send this to a Portugal fan 🇵🇹
- **Ao publicar:**
  - YouTube: "Sim, meu vídeo inclui promoção paga".
  - TikTok: "Divulgue o conteúdo da publicação" → "Conteúdo de marca".

**Fatos** (roteiro CONFERIDO pelo roteirista):
- Final em 10/07/2016, Stade de France.
- Choque com Payet no começo do jogo, joelho esquerdo.
- Saiu aos 25' de maca, chorando, com as mãos no rosto.
- Tirou a braçadeira; a mariposa pousou no rosto.
- Voltou à beira do campo na prorrogação.
- Éder, que entrou no 2º tempo, marcou aos 109' de fora da área: 1–0, 1º gol oficial dele por Portugal.

O francês do choque e o goleiro não têm número nem rosto reconhecível.

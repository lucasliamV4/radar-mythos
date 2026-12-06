# Modelo: processo completo e critérios de aprovação da animação

**Quem preenche:** o animador original (animador-lote3 / animador não agendado 1).

**Quem usa:**
- o animador agendado (finalizador agendado 1), para produzir;
- o próprio animador original, para revisar cada entrega no ciclo de `animation_reviews`.

**Onde gravar:**
- `referencia/metodos/processo-animacao.md`: o passo a passo, partes A e B abaixo;
- `referencia/metodos/criterios-animacao.md`: os critérios, parte C;
- `radar_config.criterios_animacao` (Supabase): os critérios em JSON, mesma versão do .md.

Toda mudança de critério gera versão nova (v1, v2…), com data e motivo.

---

## A. Processo no Figma (personagens, roupas, poses)
Descreva como o animador agendado faria do zero, clicando ou chamando a ferramenta, sem pular etapa:
1. **Arquivos do Figma:** link de cada arquivo, páginas, nomes dos frames e dos componentes (rig do Luca, elencos p7_maldini, p8_messi…, camisas). Qual é a fonte de verdade: o Figma ou o código.
2. **Personagem novo:** como duplicar o rig do Luca, trocar rosto, cabelo e pele, montar o build adulto, nomear camadas e conferir a folha frente/costas/lado.
3. **Camisa nova:** base, listra, gola, número, nome, cor e contorno; sem escudo nem patrocinador.
4. **Poses-chave da cena:** como montar a folha de poses no Figma.
5. **Do Figma para o código:** como o vetor e as propriedades de traço (perfil de largura dos traços finos) vão para `rig/*.mjs`. Formato, escala, ordem de camadas, o que é copiado à mão e o que é gerado.
6. **Do código para o Figma** (quando se ajusta no Figma): como trazer de volta sem perder propriedades.
7. **Erros comuns** e como reconhecer cada um na folha de poses.

## B. Processo de animação e render
O que o `animador/LEIA.md` não cobre ou faz diferente dos vídeos publicados:
1. **Estádio e arquibancada dos publicados:** qual função, quais parâmetros (fileiras, cor, densidade, movimento).
2. **Traço "doodle":** se é usado, em quais cenas, intensidade, ritmo de troca das texturas e quais texturas.
3. **Torcida em primeiro plano** (bonecos): quando entra e quando não entra.
4. **Movimento:** easing, quadros por pose, holds, câmera (push-in %, velocidade).
5. **Som:** camadas, volumes, torcida (arquivos Mixkit) e LUFS.

## C. Critérios de aprovação (o que você mede para aprovar ou reprovar)
Cada critério precisa de um **valor ou faixa medível** e da forma de medir. Exemplos para completar, corrigir ou trocar:

| # | critério | como medir | faixa aprovada | peso (P0/P1/P2) |
|---|---|---|---|---|
| 1 | Tremor de traço | diferença média entre quadros seguidos (270×480, cinza) numa cena parada | ≤ ? e sem pico periódico a cada 3 quadros | P0 |
| 2 | Estilo da arquibancada | comparação lado a lado com um quadro de referência publicado | mesmo padrão (fileiras escuras ao fundo) | P0 |
| 3 | Personagem fiel ao Figma | folha de poses contra o componente | proporções, cores e traço iguais | P0 |
| 4 | Adulto parece adulto | build e rosto | head 0.8, arm 1.2, sx 1.16, sy 1.22 | P0 |
| 5 | Quadros mortos | `tools/revisar.py` | 0 fora de HOLDS | P1 |
| 6 | Ritmo de cortes | `scdet` / plano médio | 1,5–2,5 s | P1 |
| 7 | Legibilidade e área segura | quadros reais em 360 px | nada fora de x 120–888 / y 288–1248 | P1 |
| 8 | Loudness | ffmpeg ebur128 | −14 ± 1 LUFS | P2 |
| … | | | | |

**Regra de decisão:** qualquer P0 fora da faixa = REPROVADO. P1 fora da faixa = REPROVADO, salvo exceção escrita pelo revisor. P2 vira nota.

**Referências visuais:** liste os quadros ou mp4 de `referencia/publicados-antigos/` que servem de padrão para cada critério.

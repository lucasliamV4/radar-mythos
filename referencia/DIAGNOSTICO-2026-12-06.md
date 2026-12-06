# Diagnóstico do fluxo (06/12/2026): o que deu errado e por quê

Levantado no Supabase (mission_tasks, content_queue, radar_config, reports) e no GitHub (6 branches). Cada item também está registrado em `ops_incidents` (Supabase), onde os chats acrescentam novos casos.

## 1. Não existe um lugar único para os arquivos
- **O que se vê:** narrações soltas na raiz da `main`, motor e narração emendada no `animador`, vídeos finais e prompts no `renders`, e mais 3 branches de sessões.
- **Por quê:** cada chat recebeu um destino diferente ao longo de 3 dias, e cada sessão só faz push no próprio branch.
- **Correção:** `main/referencia/` é a fonte única (ver README). A consolidação é a tarefa `referencia` em `mission_tasks`.

## 2. A grade de publicação muda e as notas antigas continuam valendo
- **O que se vê:** em 24 h houve grade fixa, depois "grade dinâmica". Itens sem data ainda têm "AGENDA 06/12 11:00" nas notas (#18, #19, #20, #10, #37).
- **Por quê:** vários chats escrevem em `content_queue.notes` por concatenação, e regra nova não apaga a velha. O radar reagendou vídeos no mesmo dia em que o dono decidiu a grade dinâmica.
- **Correção:** a grade vale só em `publish_date`/`slot`; quem preenche é o animador (`pipeline.grade`). Notas com agenda antiga recebem o prefixo `[OBSOLETO]`.

## 3. Ninguém registra o que foi publicado
- **O que se vê:** em 05/12 foi ao ar um vídeo fora da fila e as 3 pautas do dia ficaram paradas. Em 06/12, #16, #3 e #11 continuam "pronto".
- **Por quê:** a publicação é manual, e nenhuma etapa grava `posted_post_ids`/`posted_at` nem qual versão subiu.
- **Correção:** `video_assets` (cada versão → posts). O radar noturno liga os posts novos à versão; quem publica marca `PUBLICADO.md`.

## 4. A métrica de aprendizado tem poucos casos e mistura versões
- **O que se vê:** `content_learning` só tem 7 posts com escolhas registradas, todas retroativas. "Capa objeto = 5x" vem de 1 caso.
- **Por quê:** as escolhas (capa, título, duração) ficam na pauta, e não na versão publicada. Refações (Messi v6 → v7) e posts fora da fila somem da conta.
- **Correção:** medir por versão (`video_assets`) e só tirar regra com 3+ casos (já é a regra do pipeline).

## 5. A narração trava
- **O que se vê:** #1 e #5 ficaram sem narração: cota gratuita do Gemini TTS (10/dia) esgotada, e um take saiu com o estilo lido em voz alta.
- **Por quê:** plano gratuito, um take por fala e estilo junto do texto.
- **Correção:** 1 take por vídeo com todas as falas, estilo só no campo de instrução, prioridade para os vídeos com data e decisão do dono sobre plano pago ou uso da interface web.

## 6. O animador não ficou agendado
- **O que se vê:** o roteirista roda na nuvem; o animador está "pendente_criacao_manual".
- **Por quê:** a tarefa local precisa ser criada pelo app desktop, e a nuvem não alcança o Chrome logado.
- **Correção:** o dono cria pelo app, ou o animador passa a usar só a API (nuvem) com cota suficiente.

## 7. Assets de som ficaram para trás
A torcida dos vídeos refeitos saiu sintética, porque os 3 sons da Mixkit só existem na máquina antiga (a licença não permite subir).

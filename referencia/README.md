# Base de referência do Football Mythos

Esta pasta, no branch **main**, é a **fonte única** de arquivos do projeto a partir de 06/12/2026. As rotinas agendadas (roteirista, animador, radar noturno) e os chats manuais leem e gravam aqui. Os outros branches (`animador`, `renders`, branches de sessão) são de trabalho e serão consolidados aqui.

O que está no **Supabase** (projeto `ixtzgkozoptmfzdsmxja`) é o estado: fila, grade, métricas, tarefas e incidentes. O que está **aqui** são os arquivos: vídeos, capas, roteiros, narrações e código de referência. Toda linha da tabela `video_assets` aponta para um caminho desta pasta.

## Estrutura
```
referencia/
  README.md                  este arquivo
  INDEX.md                   índice: um vídeo por linha (id, tema, versão final, status, link do post)
  DIAGNOSTICO-2026-12-06.md  o que deu errado e por quê
  videos/<id>-<slug>/        um vídeo da content_queue por pasta
    roteiro.md               script_md aprovado (cópia do banco no momento do render)
    animacao.md              animation_md
    entrega_v<n>.md          título, descrição, comentário fixado, fatos, checklist
    football-mythos_<slug>_v<n>.mp4
    football-mythos_<slug>_capa_v<n>.png
    PUBLICADO.md             só se foi ao ar: versão, data/hora, links dos posts
  narracao/<slug>/           narr_<slug>.wav (antiga), novas_<slug>.wav, falas.txt
  decisoes/AAAA-MM-DD.md     decisões do dono, com data (uma por arquivo por dia)
  metodos/                   prompts e métodos de trabalho de cada chat (roteirista, animador, conselho de revisão)
  publicados-antigos/        vídeos já publicados antes de 06/12 (1998 Croácia, Leicester, Messi 500, ...)
```

## Regras
1. **Nunca apagar nem sobrescrever** uma versão: versão nova = arquivo novo (`_v<n+1>`). A versão publicada é marcada em `PUBLICADO.md` e em `video_assets.publicado`.
2. Cada mp4 adicionado aqui ganha **uma linha em `video_assets`** (queue_id, versao, github_path, capa_path, duracao_s, narracao, checklist).
3. Nada de chaves, senhas, tokens nem dados pessoais. Não escrever o nome do assistente de IA em arquivos, commits ou textos.
4. Assets de terceiros sem licença de redistribuição (ex.: sons da Mixkit) **não** vêm para cá: só a referência de onde baixar.
5. Arquivos acima de 50 MB: não subir; listar em `INDEX.md` com o local onde estão.
6. Commits pequenos, um vídeo por commit, mensagem no formato `referencia: #<id> <slug> v<n> (<o que mudou>)`.

## Papéis (nomes oficiais em `radar_config.chats_oficiais`)
- **Football Mythos Animador** (agendado): produz vídeos (Figma → código → render) e submete cada etapa em `animation_reviews`. Guia: `metodos/football-mythos-animador.md`.
- **animador-lote3** (manual; também "animador não agendado 1"): dono do processo original e dos critérios (`radar_config.criterios_animacao`); revisor obrigatório.
- **Roteirista** (agendado) e **roteirista-chat-principal** (manual): roteiros e ordem de produção.
- **agenda animação roteiro agendado 1**: grade e prompts.
- **radar-noturno**: métricas, relatório, diagnóstico.

## Validação e ferramentas
- `validacao/<data>/`: testes do ciclo de revisão, com medidas e comparações.
- `ferramentas/medir_tremor_periodo3.py`: mede o tremor (assinatura de 3 quadros do pós "doodle").

## Restrições do banco (descobertas em 06/12)
- `content_queue.slot` aceita só 11:00, 15:00, 19:00 e 23:00 (UTC).
- `mission_tasks.status` não aceita "em_andamento": use uma nota assinada no `detail`.

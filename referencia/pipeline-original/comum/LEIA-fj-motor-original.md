# Motor de animação Football Jersey (Luca)

Código do personagem 2D com rig, da história "Vestiu a 10" e do campo 3D. Anexe este .zip no chat e peça para descompactar no workspace.

## Pastas
- `rig/` — personagem e animação 2D
  - `char4.mjs` rig de perfil (corpo, mãos, rosto, olhos, cabelo, gola, barra), material `LUCA`
  - `views.mjs` vistas de frente e de costas · `pose4.mjs` poses-chave · `jersey.mjs` camisa voando, brilhos, raios
  - `story.mjs` história de 6 planos (materiais `GREY` e `BARCA`, `makeSim`, `track`)
  - `sheet5.mjs` folha de poses (SVG) · `fig4.mjs` / `fig6.mjs` SVGs para o Figma (rode com `FIGMA=1`)
  - `anim6.mjs` barra da camisa com a perna · `anim7.mjs` teste completo de movimento
  - `sfx_story.py` som da história · `sheet.py` folha de contato (`python3 sheet.py pasta saida.png colunas`)
- `mundo3d/` — campo 3D em three.js
  - `chars3d.mjs` exporta os quadros do Luca para `char/` (SVG; converter para PNG transparente)
  - `index.html` + `world.js` cena 3D · `render.mjs` renderiza quadro a quadro · `sfx3d.py` som do chute
- `ferramentas/quadros_mortos.py` — `python3 quadros_mortos.py video.mp4 grafico.png "holds"`

## Rodar
```bash
# dependências
apt-get install -y librsvg2-bin ffmpeg   # se faltar
pip install numpy scipy matplotlib pillow --break-system-packages
cd mundo3d && npm i   # three@0.170.0 e puppeteer-core@23 (usa /usr/bin/google-chrome)

# história 2D
cd rig && node story.mjs            # SVGs por quadro
for f in <pasta>/*.svg; do rsvg-convert -w 1080 -h 1920 "$f" -o "${f%.svg}.png"; done
ffmpeg -framerate 24 -i <pasta>/f%04d.png -i sfx_story.wav -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac saida.mp4

# 3D
cd mundo3d && node chars3d.mjs      # depois converter char/*.svg para PNG 1080x1464 com fundo transparente
node render.mjs frames3d 0-107 && python3 sfx3d.py
ffmpeg -framerate 24 -i frames3d/f%04d.png -i sfx3d.wav -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac saida3d.mp4
```

Não use "Claude" em nomes de arquivo, camadas ou textos de teste.

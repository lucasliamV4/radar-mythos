// Motor do lote 2 do Football Mythos (regras das métricas de 30/11).
// Linha do tempo a partir das falas, câmera que muda a cada 36–48 quadros, texto na área segura, freeze, loop último = primeiro.
import { readFileSync } from "fs";
import { svgFrame, makeText, vig, flashRect, f2, T, who, crowd, ballSvg, confetti, board, rain, floodlights, trophy, shirtless, BZ, blurG, blurX } from "./fmkit.mjs";
import { E, clamp, spring, rng, LIME, mixHex, textBlock, layout } from "./fmstyle.mjs";
export { svgFrame, vig, flashRect, f2, T, who, crowd, ballSvg, confetti, board, rain, floodlights, trophy, shirtless, BZ, blurG, blurX, E, clamp, spring, rng, LIME, mixHex };

const NARR = "/work/animador/lote3/narr/antigas";
// lê as durações das falas limpas do vídeo e monta a linha do tempo
// o: { pre: {i: quadros extras antes da fala i}, gap: quadros entre falas, start: quadro da 1ª fala, reveal: índice da fala da revelação,
//      tail: quadros depois do fim da pergunta (antes do loop), loop: quadros da volta ao quadro 0 }
export function timeline(v, o = {}) {
  const durs = JSON.parse(readFileSync(`${NARR}/durs.json`, "utf8"))[v];
  const gap = o.gap ?? 8, starts = [], ends = [];
  let f = o.start ?? 2;
  durs.forEach((d, i) => {
    if (i > 0) f += gap + (o.pre?.[i] ?? 0);
    if (i === o.reveal) f += 12;                       // 12 quadros de silêncio total antes da revelação
    starts.push(Math.round(f)); f += d * 24; ends.push(Math.round(f));
  });
  const q = durs.length - 1, loop = o.loop ?? 12;
  const qOn = starts[q] - 2;                           // pergunta na tela
  const N = Math.max(ends[q] + (o.tail ?? 14), qOn + 16 + 60) + loop;
  return { durs, starts, ends, N, q, qOn, loopAt: N - loop, silence: o.reveal != null ? [starts[o.reveal] - 12, starts[o.reveal]] : null };
}

// câmera: cada bloco de ~40 quadros tem um enquadramento/movimento diferente (corte seco ou movimento novo)
// moves: lista de { s0, s1 (escala), x0, x1, y0, y1 } por bloco; cx, cy = centro do zoom
export const f4 = (x) => Math.round(x * 10000) / 10000;
export function camBlock(l, len, moves, cx = 540, cy = 960, blend = 10) {
  const i = Math.min(moves.length - 1, Math.floor(l / len)), lt = l - i * len, u = clamp(lt / len), m = moves[i];
  const k = m.ease === "out" ? BZ.out(u) : BZ.drift(u);
  let s = m.s0 + (m.s1 - m.s0) * k, x = (m.x0 ?? 0) + ((m.x1 ?? 0) - (m.x0 ?? 0)) * k, y = (m.y0 ?? 0) + ((m.y1 ?? 0) - (m.y0 ?? 0)) * k;
  if (blend > 0 && i > 0 && lt < blend && !m.cut) { // movimento novo sem salto: sai do fim do bloco anterior e chega no novo com ease em `blend` quadros
    const p = moves[i - 1], b = BZ.io(lt / blend);
    s = p.s1 + (s - p.s1) * b; x = (p.x1 ?? 0) + (x - (p.x1 ?? 0)) * b; y = (p.y1 ?? 0) + (y - (p.y1 ?? 0)) * b;
  }
  return { i, u, open: `<g transform="translate(${f4(cx + x)} ${f4(cy + y)}) scale(${f4(s)}) translate(${-cx} ${-cy})">`, close: "</g>" };
}
export const push = (l, len, amt = 0.04, cx = 540, cy = 960, s0 = 1) => { const s = s0 + amt * BZ.drift(clamp(l / len)); return `<g transform="translate(${cx} ${cy}) scale(${f4(s)}) translate(${-cx} ${-cy})">`; };
// freeze: tempo local que para em `at` por `len` quadros
export const freezeT = (l, at, len) => (l < at ? l : l < at + len ? at : l - len);

// texto da tela (exatamente como no roteiro): [frase, índice da 1ª palavra em limão]
// o.y = linha de base da 1ª linha (área segura 288–1248); maxW ≤ 768 (x 120–888); abaixo de y 840 use maxW ≤ 660
export function text(sentence, hlFrom, f, o = {}) {
  if (process.env.FM_NOTEXT) return "";
  const size = o.size ?? 108, maxW = o.maxW ?? 760;
  // "|" força quebra de linha (não aparece); "·" no fim de linha some
  let lines = [], wi = 0;
  for (const chunk of sentence.split("|")) { const ws = chunk.trim().split(" ").length; const ls = layout(chunk.trim(), size, maxW, hlFrom - wi); lines.push(...ls); wi += ws; }
  // "·" nunca abre nem fecha linha: some nas pontas
  lines = lines.map((ln) => { let a = 0, b = ln.length; while (a < b && ln[a][0] === "·") a++; while (b > a && ln[b - 1][0] === "·") b--; return ln.slice(a, b); }).filter((ln) => ln.length);
  return textBlock(lines, { x: o.x ?? 120, y: o.y ?? 470, size, f, style: o.style ?? "blur", out: o.out, key: o.key ?? 0, maxW, delay: o.delay, lead: o.lead, stagger: o.stagger, times: o.times });
}
// texto já pousado (quadro 0 = thumb)
export const textStatic = (sentence, hlFrom, o = {}) => text(sentence, hlFrom, 200, o);
// grafismo de contexto (data · lugar · placar): pílula escura pequena + texto grande branco/limão — fica no alto da área segura
export function ctx(label, f, o = {}) {
  if (process.env.FM_NOTEXT) return "";
  const u = BZ.out(clamp(f / 12)), size = o.size ?? 92, y = o.y ?? 360;
  return `<g opacity="${f2(clamp(f / 6))}" transform="translate(${f2((1 - u) * -40)} 0)">` + text(label, o.hl ?? 99, f, { y, size, style: "wipe", maxW: o.maxW ?? 760, key: 77 }) + `</g>`;
}

// sombra superior para leitura do texto
export const SHADE = (h = 1000, op = 0.88) => `<linearGradient id="shTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07090d" stop-opacity="${op}"/><stop offset="1" stop-color="#07090d" stop-opacity="0"/></linearGradient><rect width="1080" height="${h}" fill="url(#shTop)"/>`;
export const darken = (k) => (k > 0 ? `<rect width="1080" height="1920" fill="#000" fill-opacity="${f2(k)}"/>` : "");
let satN = 0; export const resetSat = () => { satN = 0; };
export const sat = (v, content) => (v >= 0.99 ? content : `<filter id="sat2_${satN++}"><feColorMatrix type="saturate" values="${f2(Math.max(0, v))}"/></filter><g filter="url(#sat2_${satN - 1})">${content}</g>`);
// tremor de câmera (semente fixa)
export const shake = (l, amp, seed = 1) => { const a = amp * Math.exp(-l / 10); return `translate(${f2(a * Math.sin(l * 2.1 + seed))} ${f2(a * Math.cos(l * 2.7 + seed))})`; };
// vinheta de chicote (whip) entre planos: desfoque horizontal forte nos 4 quadros em volta do corte
export const whip = (l, len, content) => { const k = l < 4 ? 1 - l / 4 : l > len - 4 ? (l - (len - 4)) / 4 : 0; return k > 0 ? blurX(k * 40, content) : content; };

// estádio genérico (arquibancada em pontos + gramado), câmera de baixo ou de cima
export function stadium(l, o = {}) {
  const cols = o.cols ?? ["#f4f4f0", "#d2142c", "#1d3f94", "#16181a"], sky = o.sky ?? ["#0b1020", "#1c2a4a"], night = o.night ?? true;
  let s = `<linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient><rect width="1080" height="1920" fill="url(#sky2)"/>`;
  const y0 = o.y0 ?? 420, h = o.h ?? 760;
  s += `<rect y="${y0 - 30}" width="1080" height="${h + 60}" fill="${o.standCol ?? "#141822"}"/>` + crowd(-20, y0, 1120, h, cols, o.seed ?? 21, l, o.jump ?? 0.4, o.dot ?? 10, o.gap ?? 28);
  if (night) s += floodlights(l, 170, 4, 0.95);
  s += `<rect y="${y0 + h}" width="1080" height="${1920 - y0 - h}" fill="${o.grass ?? "#2f7a33"}"/>`;
  for (let i = 0; i < 6; i++) s += `<rect y="${y0 + h + i * 120}" width="1080" height="60" fill="#3a8a3c" fill-opacity="0.5"/>`;
  return s;
}
// TV (sala): moldura + tela com conteúdo
export function tv(x, y, w, h, content, glow = 0.5) {
  return `<rect x="${x - 18}" y="${y - 18}" width="${w + 36}" height="${h + 36}" rx="14" fill="#0b0c0f"/><clipPath id="tvc"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#tvc)">${content}</g>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#tvGlare)" opacity="0.25"/>`;
}
export function frameN(body) { return svgFrame(body); }
export const cut = (f, ranges) => { for (let i = ranges.length - 1; i >= 0; i--) if (f >= ranges[i]) return i; return 0; };

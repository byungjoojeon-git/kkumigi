// 무대: 고른 것들을 순서대로 겹쳐 그리고, 저장할 때는 한 장의 그림으로 만든다.
import { VIEW, FACE, bodyMarkup, cartoonFaceMarkup, faceTransform } from "./doll.js";
import { parts, recolor, colorOf } from "./items.js";
import { loadImage } from "./util.js";

const NS = "http://www.w3.org/2000/svg";
const BACK_ORDER = 5, BODY_ORDER = 10, FACE_ORDER = 40;
let svgEl, faceKey = "";

// 화면 칸 모양에 맞춰 보이는 범위를 넓힌다 (인형은 가운데, 배경은 꽉 차게)
let shown = { ...VIEW };
function fitView() {
  const r = svgEl.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const a = r.width / r.height, a0 = VIEW.w / VIEW.h;
  if (a < a0) {
    const h = VIEW.w / a;
    shown = { x: VIEW.x, y: VIEW.y - (h - VIEW.h) / 2, w: VIEW.w, h };
  } else {
    const w = VIEW.h * a;
    shown = { x: VIEW.x - (w - VIEW.w) / 2, y: VIEW.y, w, h: VIEW.h };
  }
  svgEl.setAttribute("viewBox", `${shown.x} ${shown.y} ${shown.w} ${shown.h}`);
  svgEl.querySelectorAll("svg.bgfit").forEach((s) => setBox(s, shown));
}
function setBox(s, b) {
  s.setAttribute("x", b.x);
  s.setAttribute("y", b.y);
  s.setAttribute("width", b.w);
  s.setAttribute("height", b.h);
}

export function buildStage(svg) {
  svgEl = svg;
  svg.setAttribute("viewBox", `${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`);
  new ResizeObserver(fitView).observe(svg);
  svg.innerHTML = `<defs>
    <radialGradient id="s-feather"><stop offset=".86" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>
    <mask id="s-faceMask" maskUnits="userSpaceOnUse" x="${VIEW.x}" y="${VIEW.y}" width="${VIEW.w}" height="${VIEW.h}">
      <ellipse cx="${FACE.cx}" cy="${FACE.cy}" rx="${FACE.rx}" ry="${FACE.ry}" fill="url(#s-feather)"/>
    </mask></defs>`;
}

function layerList(catalog) {
  const L = [
    { id: "back", order: BACK_ORDER },
    { id: "body", order: BODY_ORDER },
    { id: "face", order: FACE_ORDER },
    ...catalog.categories.map((c) => ({ id: c.id, order: c.order ?? 50, cat: c })),
  ];
  return L.sort((a, b) => a.order - b.order);
}

function ensureLayer(id) {
  let g = svgEl.querySelector(`:scope > g[data-layer="${id}"]`);
  if (!g) {
    g = document.createElementNS(NS, "g");
    g.dataset.layer = id;
    svgEl.appendChild(g);
  }
  return g;
}

export function renderStage(catalog, state) {
  const layers = layerList(catalog);
  const groups = {};
  for (const L of layers) {
    groups[L.id] = ensureLayer(L.id);
    svgEl.appendChild(groups[L.id]); // 순서대로 다시 붙인다
  }

  // 몸
  groups.body.innerHTML = `<g>${bodyMarkup(state.skin)}</g>`;

  // 얼굴 (사진은 바뀔 때만 다시 넣는다)
  const fk = state.face ? `${state.face.src.length}|${faceTransform(state.face)}|${state.skin}` : `cartoon|${state.skin}`;
  if (fk !== faceKey) {
    faceKey = fk;
    if (state.face) {
      const f = state.face;
      groups.face.innerHTML = `<g><ellipse cx="${FACE.cx}" cy="${FACE.cy}" rx="${FACE.rx - 3}" ry="${FACE.ry - 3}" fill="${state.skin}"/></g>
        <g data-photo="1" mask="url(#s-faceMask)"><image href="${f.src}" width="${f.w}" height="${f.h}" transform="${faceTransform(f)}" preserveAspectRatio="none"/></g>`;
    } else {
      groups.face.innerHTML = `<g>${cartoonFaceMarkup(state.skin)}</g>`;
    }
  }

  // 꾸미기 그림
  let backHtml = "";
  for (const L of layers) {
    if (!L.cat) continue;
    const cat = L.cat;
    let html = "";
    for (const id of state.pick[cat.id] || []) {
      const it = cat.items.find((i) => i.id === id);
      if (!it) continue;
      const p = parts(cat, it, `s-${cat.id}-${it.id}-`);
      const blend = it.blend ? ` data-blend="${it.blend}" style="mix-blend-mode:${it.blend}"` : "";
      const tag = ` data-cat="${cat.id}" data-item="${it.id}"`;
      if (p.back) backHtml += `<g${tag}>${p.back}</g>`;
      const front = cat.id === "background"
        ? `<svg class="bgfit" viewBox="${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}" preserveAspectRatio="xMidYMid slice" x="${shown.x}" y="${shown.y}" width="${shown.w}" height="${shown.h}">${p.front}</svg>`
        : p.front;
      html += `<g${tag}${blend}>${front}</g>`;
    }
    groups[cat.id].innerHTML = html;
  }
  groups.back.innerHTML = backHtml;

  // 색 입히기
  svgEl.querySelectorAll("g[data-item]").forEach((g) => {
    const cat = catalog.categories.find((c) => c.id === g.dataset.cat);
    const it = cat && cat.items.find((i) => i.id === g.dataset.item);
    if (it) recolor(g, colorOf(state, cat, it));
  });
}

// ---------- 저장용 한 장 그림 ----------
export async function exportCanvas(state, K = 2) {
  const W = VIEW.w * K, H = VIEW.h * K;
  const cv = document.createElement("canvas");
  cv.width = W;
  cv.height = H;
  const ctx = cv.getContext("2d");
  const ser = new XMLSerializer();
  for (const layer of svgEl.querySelectorAll(":scope > g[data-layer]")) {
    for (const g of layer.children) {
      if (g.dataset.photo) {
        await drawPhoto(ctx, state.face, K);
        continue;
      }
      const copy = g.cloneNode(true);
      copy.querySelectorAll("svg.bgfit").forEach((s) => setBox(s, VIEW)); // 저장할 때는 기본 크기로
      const xml = ser.serializeToString(copy);
      const svg = `<svg xmlns="${NS}" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}" width="${W}" height="${H}">${xml}</svg>`;
      const img = await loadImage("data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg));
      ctx.globalCompositeOperation = g.dataset.blend === "multiply" ? "multiply" : "source-over";
      ctx.drawImage(img, 0, 0, W, H);
    }
  }
  ctx.globalCompositeOperation = "source-over";
  return cv;
}

// 사진을 얼굴 타원 안에 가장자리를 부드럽게 해서 그린다
export async function drawPhoto(ctx, f, K, feather = true) {
  const img = await loadImage(f.src);
  const off = document.createElement("canvas");
  off.width = ctx.canvas.width;
  off.height = ctx.canvas.height;
  const o = off.getContext("2d");
  o.setTransform(K, 0, 0, K, -VIEW.x * K, -VIEW.y * K);
  o.translate(f.tx, f.ty);
  o.rotate((f.rot * Math.PI) / 180);
  o.scale(f.s, f.s);
  o.drawImage(img, -f.w / 2, -f.h / 2, f.w, f.h);
  if (feather) {
    o.setTransform(K, 0, 0, K, -VIEW.x * K, -VIEW.y * K);
    o.translate(FACE.cx, FACE.cy);
    o.scale(FACE.rx / FACE.ry, 1);
    const gr = o.createRadialGradient(0, 0, 0, 0, 0, FACE.ry);
    gr.addColorStop(0, "rgba(0,0,0,1)");
    gr.addColorStop(0.86, "rgba(0,0,0,1)");
    gr.addColorStop(1, "rgba(0,0,0,0)");
    o.globalCompositeOperation = "destination-in";
    o.fillStyle = gr;
    o.fillRect(-2000, -2000, 4000, 4000);
  }
  ctx.globalCompositeOperation = "source-over";
  ctx.drawImage(off, 0, 0);
}

// 볼 근처 색을 읽어 몸 피부색으로 쓴다
export async function sampleSkin(f) {
  const cv = document.createElement("canvas");
  cv.width = VIEW.w;
  cv.height = VIEW.h;
  const ctx = cv.getContext("2d");
  await drawPhoto(ctx, f, 1, false);
  let r = 0, g = 0, b = 0, n = 0;
  for (const [x, y] of [[150, 196], [250, 196], [200, 150]]) {
    const d = ctx.getImageData(x - VIEW.x - 8, y - VIEW.y - 8, 16, 16).data;
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] < 200) continue;
      r += d[i]; g += d[i + 1]; b += d[i + 2]; n++;
    }
  }
  if (!n) return null;
  const hex = (v) => Math.round(Math.min(255, v / n)).toString(16).padStart(2, "0");
  return "#" + hex(r) + hex(g) + hex(b);
}

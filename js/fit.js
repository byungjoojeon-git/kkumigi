// 얼굴 맞추기: 한 손가락으로 옮기고, 두 손가락으로 크기·기울기를 바꾼다.
import { FACE, faceTransform } from "./doll.js";

let svg, face, onChange;
const pts = new Map();
let start = null;

export function setupFit(svgEl, changed) {
  svg = svgEl;
  onChange = changed;
  svg.addEventListener("pointerdown", (e) => {
    if (!face) return;
    svg.setPointerCapture(e.pointerId);
    pts.set(e.pointerId, toSvg(e));
    begin();
  });
  svg.addEventListener("pointermove", (e) => {
    if (!pts.has(e.pointerId)) return;
    pts.set(e.pointerId, toSvg(e));
    apply();
  });
  const end = (e) => {
    if (!pts.delete(e.pointerId)) return;
    begin();
  };
  svg.addEventListener("pointerup", end);
  svg.addEventListener("pointercancel", end);
  // 컴퓨터에서 시험할 때: 바퀴로 크기
  svg.addEventListener("wheel", (e) => {
    if (!face) return;
    e.preventDefault();
    zoom(e.deltaY < 0 ? 1.05 : 1 / 1.05);
  }, { passive: false });
}

export function setFace(f) {
  face = f;
  pts.clear();
  draw();
}

function toSvg(e) {
  const p = svg.createSVGPoint();
  p.x = e.clientX;
  p.y = e.clientY;
  const q = p.matrixTransform(svg.getScreenCTM().inverse());
  return { x: q.x, y: q.y };
}

function begin() {
  start = { f: { ...face }, p: [...pts.values()].map((p) => ({ ...p })) };
}

function apply() {
  const cur = [...pts.values()];
  if (cur.length === 1 && start.p.length === 1) {
    face.tx = start.f.tx + cur[0].x - start.p[0].x;
    face.ty = start.f.ty + cur[0].y - start.p[0].y;
  } else if (cur.length >= 2 && start.p.length >= 2) {
    const [a0, b0] = start.p, [a1, b1] = cur;
    const c0 = { x: (a0.x + b0.x) / 2, y: (a0.y + b0.y) / 2 };
    const c1 = { x: (a1.x + b1.x) / 2, y: (a1.y + b1.y) / 2 };
    const d0 = Math.hypot(b0.x - a0.x, b0.y - a0.y) || 1;
    const k = Math.hypot(b1.x - a1.x, b1.y - a1.y) / d0;
    const ang = Math.atan2(b1.y - a1.y, b1.x - a1.x) - Math.atan2(b0.y - a0.y, b0.x - a0.x);
    const vx = start.f.tx - c0.x, vy = start.f.ty - c0.y;
    const cos = Math.cos(ang), sin = Math.sin(ang);
    face.tx = c1.x + k * (vx * cos - vy * sin);
    face.ty = c1.y + k * (vx * sin + vy * cos);
    face.s = start.f.s * k;
    face.rot = start.f.rot + (ang * 180) / Math.PI;
  }
  draw();
}

// 단추용: 얼굴 틀 가운데를 기준으로 크게/작게, 돌리기
export function zoom(k) {
  if (!face) return;
  face.tx = FACE.cx + (face.tx - FACE.cx) * k;
  face.ty = FACE.cy + (face.ty - FACE.cy) * k;
  face.s *= k;
  draw();
}
export function rotate(deg) {
  if (!face) return;
  const a = (deg * Math.PI) / 180, cos = Math.cos(a), sin = Math.sin(a);
  const vx = face.tx - FACE.cx, vy = face.ty - FACE.cy;
  face.tx = FACE.cx + vx * cos - vy * sin;
  face.ty = FACE.cy + vx * sin + vy * cos;
  face.rot += deg;
  draw();
}

function draw() {
  if (!face) return;
  for (const img of svg.querySelectorAll("image.fitimg")) {
    if (img.getAttribute("href") !== face.src) img.setAttribute("href", face.src);
    img.setAttribute("width", face.w);
    img.setAttribute("height", face.h);
    img.setAttribute("transform", faceTransform(face));
  }
  onChange && onChange(face);
}

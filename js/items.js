// 꾸미기 그림을 읽고, 색을 입히고, 고르는 칸 그림(썸네일)을 만든다.
import { shade } from "./util.js";
import { cartoonFaceMarkup } from "./doll.js";

const store = new Map(); // "종류/그림" -> { back, front, ok }
const thumbBox = new Map(); // "종류/그림" -> viewBox 글자

export const keyOf = (cat, it) => `${cat.id}/${it.id}`;

export async function loadAll(catalog) {
  const jobs = [];
  for (const cat of catalog.categories) {
    for (const it of cat.items) {
      jobs.push(
        fetch("items/" + it.file)
          .then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); })
          .then((t) => store.set(keyOf(cat, it), parse(t)))
          .catch((e) => {
            console.warn("그림을 읽지 못함:", it.file, e);
            store.set(keyOf(cat, it), { back: "", front: "", ok: false });
          }),
      );
    }
  }
  await Promise.all(jobs);
}

// 그림 안의 id 가 서로 부딪치지 않도록 __P__ 자리표를 붙여 둔다 (그릴 때 고유한 이름으로 바꾼다)
function parse(text) {
  text = text
    .replace(/\bid="([^"]+)"/g, 'id="__P__$1"')
    .replace(/url\(#([^)]+)\)/g, "url(#__P__$1)")
    .replace(/href="#([^"]+)"/g, 'href="#__P__$1"');
  const doc = new DOMParser().parseFromString(text, "image/svg+xml");
  if (doc.querySelector("parsererror")) throw new Error("SVG 형식 오류");
  const root = doc.documentElement;
  const ser = new XMLSerializer();
  let back = "";
  for (const el of [...root.querySelectorAll('[data-part="back"]')]) {
    back += [...el.childNodes].map((n) => ser.serializeToString(n)).join("");
    el.remove();
  }
  const front = [...root.childNodes].map((n) => ser.serializeToString(n)).join("");
  return { back, front, ok: true };
}

export function parts(cat, it, prefix) {
  const p = store.get(keyOf(cat, it)) || { back: "", front: "", ok: false };
  const fix = (s) => s.split("__P__").join(prefix);
  return { back: fix(p.back), front: fix(p.front), ok: p.ok };
}

// 색 목록에 "rainbow" 를 넣으면 무지개색 (위에서 아래로 빨주노초파보)
export const RAINBOW = ["#ff6b6b", "#ffa94d", "#ffd43b", "#69db7c", "#4dabf7", "#9775fa"];
let rainbowId = 0;
function paintRainbow(el) {
  // 저장할 때 무리(그룹)마다 따로 그리므로, 무지개 정의를 그 그룹 안에 넣는다
  const host = el instanceof SVGElement ? el : el.querySelector("svg");
  if (!host) return;
  host.querySelectorAll("defs[data-rainbow]").forEach((d) => d.remove());
  const id = `rb${++rainbowId}`;
  const grad = (suffix, amt) => `<linearGradient id="${id}${suffix}" gradientUnits="userSpaceOnUse" x1="0" y1="50" x2="0" y2="400">${
    RAINBOW.map((c, i) => `<stop offset="${(i / (RAINBOW.length - 1)).toFixed(2)}" stop-color="${amt ? shade(c, amt) : c}"/>`).join("")}</linearGradient>`;
  host.insertAdjacentHTML("afterbegin", `<defs data-rainbow="1">${grad("", 0)}${grad("d", -0.22)}${grad("l", 0.4)}</defs>`);
  el.querySelectorAll(".c").forEach((n) => n.setAttribute("fill", `url(#${id})`));
  el.querySelectorAll(".cd").forEach((n) => n.setAttribute("fill", `url(#${id}d)`));
  el.querySelectorAll(".cl").forEach((n) => n.setAttribute("fill", `url(#${id}l)`));
}

// class="c" 는 고른 색, "cd" 는 조금 어둡게, "cl" 은 밝게
export function recolor(el, color) {
  if (!color) return;
  if (color === "rainbow") return paintRainbow(el);
  el.querySelectorAll(".c").forEach((n) => n.setAttribute("fill", color));
  el.querySelectorAll(".cd").forEach((n) => n.setAttribute("fill", shade(color, -0.22)));
  el.querySelectorAll(".cl").forEach((n) => n.setAttribute("fill", shade(color, 0.4)));
}

// 색 저장 이름: 그림에 자기 색 목록이 있으면 그림별, 아니면 종류별(머리색처럼)
export function colorKey(cat, it) {
  if (it && it.colors) return `${cat.id}/${it.id}`;
  if (cat.colors) return cat.id;
  return null;
}
export function colorList(cat, it) {
  return (it && it.colors) || cat.colors || null;
}
export function colorOf(state, cat, it) {
  const k = colorKey(cat, it);
  if (!k) return null;
  return state.colors[k] || colorList(cat, it)[0];
}

// ---------- 고르는 칸 그림 ----------
function thumbInner(cat, it, skin, prefix) {
  const p = parts(cat, it, prefix);
  if (!p.ok) return `<text x="200" y="330" font-size="120" text-anchor="middle">?</text>`;
  const face = cat.thumb === "face" ? cartoonFaceMarkup(skin) : "";
  return p.back + face + p.front;
}

function measure(cat, it, skin) {
  const k = keyOf(cat, it);
  if (thumbBox.has(k)) return thumbBox.get(k);
  if (cat.id === "background") {
    thumbBox.set(k, "-40 40 480 480");
    return thumbBox.get(k);
  }
  // 종류에 thumbBox 가 있으면 그 부분만 크게 보여 준다 (팔찌처럼 양쪽이 멀리 떨어진 것)
  if (cat.thumbBox) {
    thumbBox.set(k, cat.thumbBox);
    return cat.thumbBox;
  }
  let m = document.getElementById("measure");
  if (!m) {
    m = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    m.id = "measure";
    m.setAttribute("viewBox", "0 0 400 640");
    m.setAttribute("style", "position:absolute;left:-9999px;top:0;width:400px;height:640px;visibility:hidden");
    document.body.appendChild(m);
  }
  m.innerHTML = `<g>${thumbInner(cat, it, skin, "m-")}</g>`;
  let b;
  try { b = m.firstChild.getBBox(); } catch { b = { x: 0, y: 0, width: 400, height: 640 }; }
  m.innerHTML = "";
  if (!b.width || !b.height) b = { x: 0, y: 0, width: 400, height: 640 };
  const size = Math.max(b.width, b.height) * 1.12;
  const cx = b.x + b.width / 2, cy = b.y + b.height / 2;
  const vb = `${(cx - size / 2).toFixed(1)} ${(cy - size / 2).toFixed(1)} ${size.toFixed(1)} ${size.toFixed(1)}`;
  thumbBox.set(k, vb);
  return vb;
}

export function thumbSVG(cat, it, skin) {
  const vb = measure(cat, it, skin);
  return `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid ${cat.id === "background" ? "slice" : "meet"}">${thumbInner(cat, it, skin, `t-${cat.id}-${it.id}-`)}</svg>`;
}

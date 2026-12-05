// 인형의 기본 몸과 얼굴 자리. 꾸미기 그림은 모두 이 좌표(가로 400, 세로 640)에 맞춰 그린다.
// 좌표를 바꾸면 items/ 의 그림이 모두 어긋나므로 바꾸지 않는다. (items/README.md 참고)
import { shade } from "./util.js";

export const VIEW = { x: -80, y: 0, w: 560, h: 640 }; // 화면에 보이는 범위 (배경 포함)
export const FACE = { cx: 200, cy: 172, rx: 80, ry: 92 }; // 얼굴 사진이 들어가는 타원
export const GUIDE = { eyeL: [167, 170], eyeR: [233, 170], mouth: [200, 226] }; // 눈·입 자리
export const DEFAULT_SKIN = "#f6d2b6";

export function bodyMarkup(skin) {
  const d = shade(skin, -0.1);
  return `
<rect fill="${skin}" x="164" y="488" width="26" height="116" rx="12"/>
<rect fill="${skin}" x="210" y="488" width="26" height="116" rx="12"/>
<ellipse cx="172" cy="606" rx="24" ry="12" fill="#c94f8a"/><ellipse cx="228" cy="606" rx="24" ry="12" fill="#c94f8a"/>
<rect fill="${skin}" x="100" y="296" width="28" height="144" rx="14" transform="rotate(12 114 300)"/>
<rect fill="${skin}" x="272" y="296" width="28" height="144" rx="14" transform="rotate(-12 286 300)"/>
<circle fill="${skin}" cx="86" cy="436" r="15"/><circle fill="${skin}" cx="314" cy="436" r="15"/>
<rect fill="${skin}" x="182" y="236" width="36" height="66" rx="12"/>
<ellipse fill="${d}" cx="200" cy="262" rx="17" ry="7" opacity=".6"/>
<path fill="${skin}" d="M150 292 Q200 300 250 292 L262 380 L250 500 L150 500 L138 380Z"/>`;
}

// 사진이 없을 때 쓰는 그림 얼굴 (눈·입이 GUIDE 자리에 있다)
export function cartoonFaceMarkup(skin) {
  const [lx, ly] = GUIDE.eyeL, [rx, ry] = GUIDE.eyeR, [mx, my] = GUIDE.mouth;
  return `
<ellipse cx="${FACE.cx}" cy="${FACE.cy}" rx="${FACE.rx}" ry="${FACE.ry}" fill="${skin}"/>
<ellipse cx="${lx}" cy="${ly}" rx="8" ry="10" fill="#3b2a24"/><ellipse cx="${rx}" cy="${ry}" rx="8" ry="10" fill="#3b2a24"/>
<circle cx="${lx + 3}" cy="${ly - 3}" r="3" fill="#fff"/><circle cx="${rx + 3}" cy="${ry - 3}" r="3" fill="#fff"/>
<path d="M196 200 Q200 205 204 200" stroke="${shade(skin, -0.25)}" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M${mx - 15} ${my - 2} Q${mx} ${my + 12} ${mx + 15} ${my - 2}" stroke="#b5524f" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
}

// 얼굴 사진의 위치: 사진 가운데가 (tx,ty), 크기 s, 기울기 rot(도)
export function faceTransform(f) {
  return `translate(${f.tx} ${f.ty}) rotate(${f.rot}) scale(${f.s}) translate(${-f.w / 2} ${-f.h / 2})`;
}

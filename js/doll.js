// 인형의 기본 몸과 얼굴 자리. 꾸미기 그림은 모두 이 좌표(가로 400, 세로 640)에 맞춰 그린다.
// 좌표를 바꾸면 items/ 의 그림이 모두 어긋나므로 바꾸지 않는다. (items/README.md 참고)
import { shade } from "./util.js";

export const VIEW = { x: -80, y: 0, w: 560, h: 640 }; // 화면에 보이는 범위 (배경 포함)
export const FACE = { cx: 200, cy: 172, rx: 80, ry: 92 }; // 얼굴 사진이 들어가는 타원
export const GUIDE = { eyeL: [167, 170], eyeR: [233, 170], mouth: [200, 226] }; // 눈·입 자리
export const DEFAULT_SKIN = "#f6d2b6";

// 신발은 몸에 그리지 않는다 (꾸미기 "신발" 칸, items/shoes/).
// 목·어깨·팔·몸통을 한 덩어리(왼쪽 반 + 거울 반)로 그려서 이음새가 없다.
// 어깨는 목에서 비스듬히 내려와 둥글게 넘어가고, 팔은 몸 옆에 붙여 내리며 위팔→팔꿈치→손목으로 가늘어진다.
// 손목 (101, 418) / (299, 418), 손 (100, 440) / (300, 440). 소매·팔찌는 이 자리에 맞춰 그린다.
export function bodyMarkup(skin) {
  const d = shade(skin, -0.1);
  return `
<rect fill="${skin}" x="164" y="488" width="26" height="120" rx="12"/>
<rect fill="${skin}" x="210" y="488" width="26" height="120" rx="12"/>
<circle fill="${skin}" cx="100" cy="440" r="14"/><circle fill="${skin}" cx="300" cy="440" r="14"/>
<path fill="${skin}" d="M200 236 L182 236 L181 266 C178 282 160 288 134 293 C114 296 99 304 97 322 C96 340 94 356 93 370 C92 386 91 404 90 424 L90 430 L111 432 C112 412 113 396 115 380 C116 368 118 356 121 346 C122 338 124 333 129 330 Q135 334 141 336 L138 380 L150 500 L200 500Z M200 236 L218 236 L219 266 C222 282 240 288 266 293 C286 296 301 304 303 322 C304 340 306 356 307 370 C308 386 309 404 310 424 L310 430 L289 432 C288 412 287 396 285 380 C284 368 282 356 279 346 C278 338 276 333 271 330 Q265 334 259 336 L262 380 L250 500 L200 500Z"/>
<path fill="${d}" opacity=".4" d="M125 331 Q131 337 140 337 Q130 333 127 327Z M275 331 Q269 337 260 337 Q270 333 273 327Z"/>
<ellipse fill="${d}" cx="200" cy="264" rx="19" ry="8" opacity=".5"/>`;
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

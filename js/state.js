// 지금 고른 것, 되돌리기, 아이패드 안에 저장 (사진은 밖으로 나가지 않는다)
import { DEFAULT_SKIN } from "./doll.js";

const KEY = "kkumigi.v1";
const FACE_KEY = "kkumigi.face.v1";

export const state = {
  face: null, // { src, w, h, tx, ty, s, rot }
  skin: DEFAULT_SKIN,
  pick: {}, // 종류 id -> [그림 id...]
  colors: {}, // 색 저장 이름 -> 색
  played: false,
};
const history = [];
let catalog;

export function initState(cat) {
  catalog = cat;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (saved) Object.assign(state, { skin: saved.skin || DEFAULT_SKIN, pick: saved.pick || {}, colors: saved.colors || {}, played: !!saved.played });
    const face = JSON.parse(localStorage.getItem(FACE_KEY) || "null");
    if (face && face.src) state.face = face;
  } catch (e) {
    console.warn("저장된 내용을 읽지 못함", e);
  }
  // 목록에서 빠진 그림은 지우고, 비어 있으면 처음 값으로
  for (const c of catalog.categories) {
    const ids = new Set(c.items.map((i) => i.id));
    let p = (state.pick[c.id] || []).filter((id) => ids.has(id));
    if (!state.pick[c.id]) p = [...(c.default || [])];
    if (c.pick === "one" && p.length === 0) p = [(c.default && c.default[0]) || c.items[0].id];
    if (c.pick !== "many") p = p.slice(0, 1);
    state.pick[c.id] = p;
  }
}

export function resetLook() {
  for (const c of catalog.categories) {
    state.pick[c.id] = [...(c.default || [])];
    if (c.pick === "one" && state.pick[c.id].length === 0) state.pick[c.id] = [c.items[0].id];
  }
  state.colors = {};
}

export function snapshot() {
  history.push(JSON.stringify({ pick: state.pick, colors: state.colors }));
  if (history.length > 80) history.shift();
}

export function undo() {
  const s = history.pop();
  if (!s) return false;
  const v = JSON.parse(s);
  state.pick = v.pick;
  state.colors = v.colors;
  save();
  return true;
}

export const canUndo = () => history.length > 0;

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify({ skin: state.skin, pick: state.pick, colors: state.colors, played: state.played }));
  } catch (e) {
    console.warn("저장 실패", e);
  }
}

export function saveFace() {
  try {
    if (state.face) localStorage.setItem(FACE_KEY, JSON.stringify(state.face));
    else localStorage.removeItem(FACE_KEY);
  } catch (e) {
    console.warn("얼굴 저장 실패", e);
  }
  save();
}

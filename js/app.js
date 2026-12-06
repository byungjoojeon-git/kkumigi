// 화면 흐름: 처음 → (사진 찍기 / 앨범) → 얼굴 맞추기 → 꾸미기 → 저장
import { $, $$, esc, toast } from "./util.js";
import { FACE } from "./doll.js";
import { loadAll, thumbSVG, recolor, colorKey, colorList, colorOf, RAINBOW } from "./items.js";
import { state, initState, snapshot, undo, save, saveFace, resetLook } from "./state.js";
import { buildStage, renderStage, exportCanvas, sampleSkin } from "./stage.js";
import { startCamera, stopCamera, capture, fileToImage, SHOT } from "./camera.js";
import { setupFit, setFace, zoom, rotate } from "./fit.js";

const CAT = window.CATALOG;
const cats = CAT.categories;
let activeCat = cats[0].id;
const lastTapped = {}; // 종류별로 마지막에 누른 그림 (색 고르기용)
let editingFace = null;
let resultBlob = null;

// ---------- 화면 바꾸기 ----------
function show(id) {
  if (id !== "camera") stopCamera();
  for (const s of ["camera", "fit"]) $("#" + s).classList.toggle("on", s === id);
  $("#start").classList.toggle("on", id === "start");
  if (id === "start") $("#sMore").hidden = !state.played;
}

// ---------- 꾸미기 화면 ----------
const catOf = (id) => cats.find((c) => c.id === id);

function render() {
  renderStage(CAT, state);
  renderPanel();
}

function renderTabs() {
  const nav = $("#cats");
  // 종류가 7개보다 많으면 두 줄로 (단추가 너무 작아지지 않게)
  nav.style.setProperty("--n", cats.length > 7 ? Math.ceil(cats.length / 2) : cats.length);
  nav.innerHTML = cats.map((c) =>
    `<button class="cat${c.id === activeCat ? " on" : ""}" data-cat="${c.id}">
       <img src="items/${esc(c.icon || c.id + "/_icon.svg")}" alt="" onerror="this.style.visibility='hidden'">${esc(c.name)}</button>`).join("");
}

function renderPanel() {
  const cat = catOf(activeCat);
  const picked = state.pick[cat.id] || [];
  const tiles = [];
  if (cat.pick === "zero-or-one") {
    tiles.push(`<button class="item${picked.length ? "" : " on"}" data-act="none">
      <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="30" fill="none" stroke="#d8c8e3" stroke-width="7"/><line x1="29" y1="71" x2="71" y2="29" stroke="#d8c8e3" stroke-width="7"/></svg><span>안 하기</span></button>`);
  }
  for (const it of cat.items) {
    tiles.push(`<button class="item${picked.includes(it.id) ? " on" : ""}" data-item="${esc(it.id)}">${thumbSVG(cat, it, state.skin)}<span>${esc(it.name)}</span></button>`);
  }
  if (cat.pick === "many") {
    tiles.push(`<button class="item" data-act="clear">
      <svg viewBox="0 0 100 100"><g transform="rotate(-30 50 50)"><rect x="22" y="38" width="56" height="26" rx="6" fill="#8fd3ff"/><rect x="22" y="38" width="22" height="26" rx="6" fill="#ff8fae"/></g></svg><span>다 지우기</span></button>`);
  }
  const box = $("#items");
  const keepScroll = box.dataset.cat === cat.id ? box.scrollTop : 0;
  box.innerHTML = tiles.join("");
  box.dataset.cat = cat.id;
  box.scrollTop = keepScroll;
  for (const el of $$("[data-item]", box)) {
    const it = cat.items.find((i) => i.id === el.dataset.item);
    recolor(el, colorOf(state, cat, it));
  }
  renderColors(cat);
}

function colorTarget(cat) {
  const picked = state.pick[cat.id] || [];
  const want = [lastTapped[cat.id], ...picked].filter(Boolean);
  for (const id of want) {
    const it = cat.items.find((i) => i.id === id);
    if (it && it.colors) return it;
  }
  if (cat.colors) return null; // 종류 전체 색 (머리색)
  return undefined;
}

function renderColors(cat) {
  const box = $("#colors");
  const it = colorTarget(cat);
  const list = it === undefined ? null : colorList(cat, it);
  if (!list) { box.classList.add("off"); box.innerHTML = ""; return; }
  box.classList.remove("off");
  const cur = colorOf(state, cat, it);
  const label = it ? `${it.name} 색` : `${cat.name} 색`;
  box.innerHTML = `<span>${esc(label)}</span>` + list.map((c) =>
    `<button class="sw${c === cur ? " on" : ""}" data-color="${c}" style="background:${c === "rainbow" ? `linear-gradient(${RAINBOW.join(",")})` : c}" aria-label="색"></button>`).join("");
  box.dataset.item = it ? it.id : "";
}

function sparkle() {
  const box = $("#sparks");
  const marks = ["✦", "✧", "★", "♥"];
  for (let i = 0; i < 7; i++) {
    const s = document.createElement("i");
    s.textContent = marks[i % marks.length];
    s.style.left = 25 + Math.random() * 50 + "%";
    s.style.top = 10 + Math.random() * 60 + "%";
    s.style.animationDelay = i * 40 + "ms";
    s.style.color = ["#fff", "#ffd34d", "#ff8cc0", "#b98cff"][i % 4];
    box.appendChild(s);
    setTimeout(() => s.remove(), 1000);
  }
}

function change(fn) {
  snapshot();
  fn();
  state.played = true;
  save();
  render();
  sparkle();
}

function onItemTap(el) {
  const cat = catOf(activeCat);
  const picked = state.pick[cat.id] || [];
  if (el.dataset.act === "none") {
    if (picked.length) change(() => (state.pick[cat.id] = []));
    return;
  }
  if (el.dataset.act === "clear") {
    if (picked.length) change(() => (state.pick[cat.id] = []));
    return;
  }
  const id = el.dataset.item;
  lastTapped[cat.id] = id;
  if (cat.pick === "one") {
    if (picked[0] === id) { renderPanel(); return; }
    change(() => (state.pick[cat.id] = [id]));
  } else if (cat.pick === "zero-or-one") {
    change(() => (state.pick[cat.id] = picked[0] === id ? [] : [id]));
  } else {
    change(() => (state.pick[cat.id] = picked.includes(id) ? picked.filter((x) => x !== id) : [...picked, id]));
  }
}

function onColorTap(el) {
  const cat = catOf(activeCat);
  const id = $("#colors").dataset.item;
  const it = id ? cat.items.find((i) => i.id === id) : null;
  const key = colorKey(cat, it);
  if (!key) return;
  change(() => {
    state.colors[key] = el.dataset.color;
    if (it && !(state.pick[cat.id] || []).includes(it.id)) {
      state.pick[cat.id] = cat.pick === "many" ? [...state.pick[cat.id], it.id] : [it.id];
    }
  });
}

// ---------- 사진 ----------
async function openCamera() {
  show("camera");
  try {
    await startCamera($("#video"));
  } catch (e) {
    console.warn(e);
    show("start");
    // 카메라를 바로 못 켜면 아이패드 기본 카메라로 찍는다
    $("#fileCam").click();
  }
}

function countdown() {
  const el = $("#count");
  return new Promise((resolve) => {
    let n = 3;
    const tick = () => {
      if (n === 0) { el.textContent = ""; resolve(); return; }
      el.textContent = n;
      el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop");
      n--;
      setTimeout(tick, 800);
    };
    tick();
  });
}

let shooting = false;
async function shoot() {
  const video = $("#video");
  if (shooting || !video.videoWidth) return;
  shooting = true;
  await countdown();
  const flash = $("#flash");
  flash.classList.remove("go"); void flash.offsetWidth; flash.classList.add("go");
  const shot = capture(video);
  shooting = false;
  // 찍는 틀의 타원이 얼굴 자리에 꼭 맞도록 처음 위치를 정한다
  const s = FACE.ry / (SHOT.ovalRy * shot.h);
  startFit({ ...shot, tx: FACE.cx, ty: FACE.cy, s, rot: 0 });
}

async function fromFile(file) {
  if (!file) return;
  try {
    const img = await fileToImage(file);
    const s = (FACE.ry * 2 * 2.6) / img.h; // 얼굴이 사진 높이의 1/3쯤이라고 보고 시작
    startFit({ ...img, tx: FACE.cx, ty: FACE.cy, s, rot: 0 });
  } catch (e) {
    toast("사진을 열지 못했어요. 다른 사진을 골라 주세요.");
  }
}

function startFit(face) {
  editingFace = face;
  show("fit");
  setFace(editingFace);
}

async function finishFit() {
  state.face = { ...editingFace };
  const skin = await sampleSkin(state.face).catch(() => null);
  if (skin) state.skin = skin;
  state.played = true;
  saveFace();
  show("dress");
  render();
  sparkle();
}

// ---------- 저장 ----------
async function saveImage() {
  const btn = $("#bSave");
  btn.disabled = true;
  try {
    const cv = await exportCanvas(state);
    resultBlob = await new Promise((r) => cv.toBlob(r, "image/png"));
    $("#resultImg").src = URL.createObjectURL(resultBlob);
    $("#result").classList.add("on");
  } catch (e) {
    console.error(e);
    toast("그림을 만들지 못했어요. 한 번 더 눌러 주세요.");
  } finally {
    btn.disabled = false;
  }
}

async function shareImage() {
  if (!resultBlob) return;
  const d = new Date();
  const name = `꾸미기-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}-${String(d.getHours()).padStart(2, "0")}${String(d.getMinutes()).padStart(2, "0")}.png`;
  const file = new File([resultBlob], name, { type: "image/png" });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file] }); } catch (e) { /* 닫음 */ }
    return;
  }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(resultBlob);
  a.download = name;
  a.click();
}

// ---------- 연결 ----------
function wire() {
  $("#cats").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    activeCat = b.dataset.cat;
    renderTabs();
    renderPanel();
  });
  $("#items").addEventListener("click", (e) => {
    const b = e.target.closest(".item");
    if (b) onItemTap(b);
  });
  $("#colors").addEventListener("click", (e) => {
    const b = e.target.closest("[data-color]");
    if (b) onColorTap(b);
  });
  $("#bHome").onclick = () => show("start");
  $("#bUndo").onclick = () => { if (undo()) render(); else toast("더 되돌릴 게 없어요"); };
  $("#bReset").onclick = () => change(resetLook);
  $("#bSave").onclick = saveImage;
  $("#bFace").onclick = () => show("start");

  $("#sCamera").onclick = openCamera;
  $("#sAlbum").onclick = () => $("#fileAlbum").click();
  $("#sCartoon").onclick = () => {
    state.face = null;
    state.skin = "#f6d2b6";
    state.played = true;
    saveFace();
    show("dress");
    render();
  };
  $("#sContinue").onclick = () => show("dress");
  $("#sRefit").onclick = () => {
    if (state.face) startFit({ ...state.face });
    else toast("사진 얼굴이 없어요. 사진을 먼저 찍어 주세요.");
  };
  $("#fileAlbum").onchange = (e) => { fromFile(e.target.files[0]); e.target.value = ""; };
  $("#fileCam").onchange = (e) => { fromFile(e.target.files[0]); e.target.value = ""; };

  $("#cBack").onclick = () => show("start");
  $("#cShot").onclick = shoot;

  $("#fBack").onclick = () => show("start");
  $("#fIn").onclick = () => zoom(1.08);
  $("#fOut").onclick = () => zoom(1 / 1.08);
  $("#fRotL").onclick = () => rotate(-5);
  $("#fRotR").onclick = () => rotate(5);
  $("#fDone").onclick = finishFit;
  setupFit($("#fitsvg"));

  $("#rShare").onclick = shareImage;
  $("#rClose").onclick = () => $("#result").classList.remove("on");

  // 아이패드에서 화면이 확대되지 않게
  document.addEventListener("gesturestart", (e) => e.preventDefault());
  document.addEventListener("visibilitychange", () => { if (document.hidden) stopCamera(); });
}

async function main() {
  initState(CAT);
  buildStage($("#stage"));
  wire();
  await loadAll(CAT);
  renderTabs();
  render();
  show("start");
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    navigator.serviceWorker.register("sw.js").catch((e) => console.warn("오프라인 준비 실패", e));
  }
}

main();

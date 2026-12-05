// 카메라와 앨범. 찍은 사진은 이 기기 안에서만 쓴다.
let stream = null;
export const SHOT = { w: 900, h: 1200, ovalRy: 0.3 }; // 찍는 틀: 3:4, 얼굴 타원 세로 반지름 = 높이의 30%

export async function startCamera(video) {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error("no-camera");
  stopCamera();
  stream = await navigator.mediaDevices.getUserMedia({
    video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 960 } },
    audio: false,
  });
  video.srcObject = stream;
  await video.play();
}

export function stopCamera() {
  if (stream) stream.getTracks().forEach((t) => t.stop());
  stream = null;
}

// 화면에 보이는 그대로(거울처럼) 3:4로 잘라 찍는다
export function capture(video) {
  const vw = video.videoWidth, vh = video.videoHeight;
  const a = SHOT.w / SHOT.h;
  let sw = vw, sh = vw / a;
  if (sh > vh) { sh = vh; sw = vh * a; }
  const c = document.createElement("canvas");
  c.width = SHOT.w;
  c.height = SHOT.h;
  const x = c.getContext("2d");
  x.translate(SHOT.w, 0);
  x.scale(-1, 1);
  x.drawImage(video, (vw - sw) / 2, (vh - sh) / 2, sw, sh, 0, 0, SHOT.w, SHOT.h);
  return { src: c.toDataURL("image/jpeg", 0.88), w: SHOT.w, h: SHOT.h };
}

export function fileToImage(file, max = 1200) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      const w = Math.round(img.naturalWidth * k), h = Math.round(img.naturalHeight * k);
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      c.getContext("2d").drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      resolve({ src: c.toDataURL("image/jpeg", 0.88), w, h });
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("사진을 열지 못함")); };
    img.src = url;
  });
}

// =====================================================================
//  꾸미기 목록 — 새 그림은 여기에 한 줄만 추가하면 화면에 나온다.
//  자세한 방법: items/README.md
// =====================================================================
//
//  종류(category) 칸의 뜻
//    id       : 폴더 이름 (영어)
//    name     : 화면에 보일 이름
//    pick     : "one"  = 꼭 하나 (머리, 옷, 배경)
//               "zero-or-one" = 하나 또는 안 하기 (목걸이 등)
//               "many" = 여러 개 같이 (화장)
//    order    : 겹치는 순서. 숫자가 클수록 위에 그려진다.
//               (몸 10, 얼굴 사진 40 은 앱이 그린다)
//    thumb    : "face" 이면 고르는 칸 그림에 얼굴을 깔아서 보여 준다
//    thumbBox : 고르는 칸 그림에서 보여 줄 부분 "x y 가로 세로" (없으면 그림 크기에 맞춤)
//    colors   : 색 고르기 목록 (그림에서 class="c" 인 부분이 바뀐다)
//    default  : 처음에 골라져 있는 것
//
//  그림(item) 칸의 뜻
//    id, name, file : 이름(영어), 화면 이름, 그림 파일
//    colors   : 이 그림만의 색 목록 (없으면 종류의 colors 를 쓴다)
//    blend    : "multiply" 이면 사진 피부에 물들듯 칠해진다 (화장용)
// =====================================================================

window.CATALOG = {
  categories: [
    {
      id: "hair", name: "머리", pick: "one", order: 60, thumb: "face", default: ["long"],
      // "rainbow" 는 무지개색 (js/items.js 의 RAINBOW)
      colors: ["#6b3e26", "#2b1d16", "#e8b84a", "#ff8cc0", "#9b6bd8", "#5fa8e8", "#c9c9d6", "#f8f6f0", "rainbow"],
      items: [
        { id: "long",     name: "긴 생머리", file: "hair/long.svg" },
        { id: "twin",     name: "양갈래",   file: "hair/twin.svg" },
        { id: "ponytail", name: "포니테일", file: "hair/ponytail.svg" },
        { id: "bob",      name: "단발",     file: "hair/bob.svg" },
        { id: "bun",      name: "똥머리",   file: "hair/bun.svg" },
        { id: "curly",    name: "곱슬머리", file: "hair/curly.svg" },
        { id: "ribbonlow", name: "리본 묶음머리", file: "hair/ribbonlow.svg" },
        { id: "halfup",   name: "반묶음 웨이브", file: "hair/halfup.svg" },
        { id: "wavybob",  name: "웨이브 단발", file: "hair/wavybob.svg" },
      ],
    },
    {
      // 옷 색: 맨 앞이 그 옷의 기본 색, 뒤는 분홍·빨강·주황·노랑·연두·민트·하늘·파랑·보라·흰색 중에서
      id: "outfit", name: "옷", pick: "one", order: 20, default: ["princess"],
      items: [
        { id: "princess", name: "공주 드레스", file: "outfit/princess.svg", colors: ["#ff7eb6", "#ff6b6b", "#ffa94d", "#ffd34d", "#a9e34b", "#38d9a9", "#74c0fc", "#4c6ef5", "#b98cff", "#f1f3f5"] },
        { id: "hanbok",   name: "한복",       file: "outfit/hanbok.svg",   colors: ["#ff5c8a", "#ff6b6b", "#ffa94d", "#ffd34d", "#a9e34b", "#38d9a9", "#74c0fc", "#4c6ef5", "#b98cff", "#f1f3f5"] },
        { id: "onepiece", name: "원피스",     file: "outfit/onepiece.svg", colors: ["#7cc8ff", "#ff7eb6", "#ff6b6b", "#ffa94d", "#ffd34d", "#a9e34b", "#38d9a9", "#4c6ef5", "#b98cff", "#f1f3f5"] },
        { id: "overalls", name: "멜빵바지",   file: "outfit/overalls.svg", colors: ["#5b8fd6", "#ff7eb6", "#ff6b6b", "#ffa94d", "#ffd34d", "#a9e34b", "#38d9a9", "#74c0fc", "#b98cff", "#f1f3f5"] },
        { id: "pajama",   name: "잠옷",       file: "outfit/pajama.svg",   colors: ["#b9a4ff", "#ff7eb6", "#ff6b6b", "#ffa94d", "#ffd34d", "#a9e34b", "#38d9a9", "#74c0fc", "#4c6ef5", "#f1f3f5"] },
        { id: "ballet",   name: "발레복",     file: "outfit/ballet.svg",   colors: ["#ffb3d1", "#ff6b6b", "#ffa94d", "#ffd34d", "#a9e34b", "#38d9a9", "#74c0fc", "#4c6ef5", "#b98cff", "#f1f3f5"] },
        // 공주풍 드레스 (캐릭터 그림이 아니라 색과 모양만 참고한 직접 그린 그림)
        { id: "ice",      name: "얼음 공주",   file: "outfit/ice.svg",      colors: ["#8fd3ff", "#ff7eb6", "#ff6b6b", "#ffa94d", "#ffd34d", "#a9e34b", "#38d9a9", "#4c6ef5", "#b98cff", "#f1f3f5"] },
        { id: "mermaid",  name: "인어 공주",   file: "outfit/mermaid.svg",  colors: ["#20c997", "#ff7eb6", "#ff6b6b", "#ffa94d", "#ffd34d", "#a9e34b", "#74c0fc", "#4c6ef5", "#b98cff", "#f1f3f5"] },
        { id: "golden",   name: "황금 무도회", file: "outfit/golden.svg",   colors: ["#ffc83d", "#ff7eb6", "#ff6b6b", "#ffa94d", "#a9e34b", "#38d9a9", "#74c0fc", "#4c6ef5", "#b98cff", "#f1f3f5"] },
        { id: "glass",    name: "유리구두",   file: "outfit/glass.svg",    colors: ["#a5d8ff", "#ff7eb6", "#ff6b6b", "#ffa94d", "#ffd34d", "#a9e34b", "#38d9a9", "#4c6ef5", "#b98cff", "#f1f3f5"] },
        { id: "apple",    name: "사과 공주",   file: "outfit/apple.svg",    colors: ["#ffd43b", "#ff7eb6", "#ff6b6b", "#ffa94d", "#a9e34b", "#38d9a9", "#74c0fc", "#4c6ef5", "#b98cff", "#f1f3f5"] },
        { id: "rose",     name: "장미 공주",   file: "outfit/rose.svg",     colors: ["#ff8cc6", "#ff6b6b", "#ffa94d", "#ffd34d", "#a9e34b", "#38d9a9", "#74c0fc", "#4c6ef5", "#b98cff", "#f1f3f5"] },
        { id: "desert",   name: "사막 공주",   file: "outfit/desert.svg",   colors: ["#3bc9db", "#ff7eb6", "#ff6b6b", "#ffa94d", "#ffd34d", "#a9e34b", "#38d9a9", "#4c6ef5", "#b98cff", "#f1f3f5"] },
        { id: "wave",     name: "물결 무도회", file: "outfit/wave.svg",     colors: ["#ffd43b", "#ff7eb6", "#ff6b6b", "#ffa94d", "#a9e34b", "#38d9a9", "#74c0fc", "#4c6ef5", "#b98cff", "#f1f3f5"] },
        { id: "village",  name: "꽃마을 드레스", file: "outfit/village.svg", colors: ["#94c973", "#ff9e9e", "#ffc078", "#ffd34d", "#38d9a9", "#74c0fc", "#4c6ef5", "#b98cff", "#ff7eb6", "#f1f3f5"] },
        { id: "apron",    name: "앞치마 원피스", file: "outfit/apron.svg",  colors: ["#6f8fe8", "#ff7eb6", "#ff6b6b", "#ffa94d", "#ffd34d", "#a9e34b", "#38d9a9", "#74c0fc", "#b98cff", "#343a40"] },
        { id: "winter",   name: "겨울 망토",   file: "outfit/winter.svg",   colors: ["#b5283c", "#ff6b6b", "#ff7eb6", "#ffa94d", "#4c6ef5", "#74c0fc", "#38d9a9", "#b98cff", "#343a40", "#f1f3f5"] },
      ],
    },
    {
      id: "shoes", name: "신발", pick: "one", order: 15, default: ["flat"],
      items: [
        { id: "flat",     name: "플랫",       file: "shoes/flat.svg",     colors: ["#c94f8a", "#ff7eb6", "#e8344e", "#ffd34d", "#74c0fc", "#4c6ef5", "#b98cff", "#38d9a9", "#343a40", "#f1f3f5"] },
        { id: "maryjane", name: "메리제인",   file: "shoes/maryjane.svg", colors: ["#e8344e", "#ff7eb6", "#c94f8a", "#ffd34d", "#74c0fc", "#4c6ef5", "#b98cff", "#38d9a9", "#343a40", "#f1f3f5"] },
        { id: "sneaker",  name: "운동화",     file: "shoes/sneaker.svg",  colors: ["#74c0fc", "#ff7eb6", "#ff6b6b", "#ffd34d", "#38d9a9", "#4c6ef5", "#b98cff", "#343a40", "#f1f3f5"] },
        { id: "glass",    name: "유리구두",   file: "shoes/glass.svg" },
        { id: "ribbon",   name: "리본 구두",  file: "shoes/ribbon.svg",   colors: ["#ff7eb6", "#e8344e", "#ffd34d", "#74c0fc", "#4c6ef5", "#b98cff", "#38d9a9", "#343a40", "#f1f3f5"] },
        { id: "glitter",  name: "반짝이 신발", file: "shoes/glitter.svg", colors: ["#b98cff", "#ff7eb6", "#e8344e", "#ffd34d", "#74c0fc", "#4c6ef5", "#38d9a9", "#343a40"] },
        { id: "boots",    name: "장화",       file: "shoes/boots.svg",    colors: ["#ffd34d", "#ff7eb6", "#e8344e", "#74c0fc", "#4c6ef5", "#b98cff", "#38d9a9", "#343a40"] },
        { id: "ballet",   name: "발레 슈즈",  file: "shoes/ballet.svg",   colors: ["#ffd6e8", "#ffb3d1", "#ffd34d", "#a5d8ff", "#d0bfff", "#f1f3f5"] },
        { id: "heels",    name: "뾰족구두",   file: "shoes/heels.svg",    colors: ["#e8344e", "#ff7eb6", "#c94f8a", "#ffd34d", "#74c0fc", "#4c6ef5", "#b98cff", "#38d9a9", "#343a40", "#f1f3f5"] },
      ],
    },
    {
      id: "makeup", name: "화장", pick: "many", order: 50, thumb: "face", default: [],
      items: [
        { id: "blush",     name: "볼터치",     file: "makeup/blush.svg",     blend: "multiply", colors: ["#ff7fa3", "#ff8a6b", "#ffa3c4", "#e8344e"] },
        { id: "lipstick",  name: "립스틱",     file: "makeup/lipstick.svg",  blend: "multiply", colors: ["#ff5c8a", "#e8344e", "#ff8a6b", "#ffa3c4", "#c06bd8"] },
        { id: "eyeshadow", name: "눈 화장",    file: "makeup/eyeshadow.svg", blend: "multiply", colors: ["#b98cff", "#8fd3ff", "#ffb3c6", "#ffd34d", "#69db7c"] },
        { id: "glitter",   name: "반짝이",     file: "makeup/glitter.svg" },
        { id: "heart",     name: "하트 스티커", file: "makeup/heart.svg", colors: ["#ff4f8b", "#b98cff", "#4dabf7", "#ffd34d"] },
        { id: "star",      name: "별 스티커",  file: "makeup/star.svg",  colors: ["#ffd34d", "#ff8cc0", "#8fd3ff"] },
        { id: "cat",       name: "고양이 수염", file: "makeup/cat.svg" },
        { id: "rainbow",   name: "무지개 그림", file: "makeup/rainbow.svg" },
      ],
    },
    {
      id: "necklace", name: "목걸이", pick: "zero-or-one", order: 30, default: [],
      items: [
        { id: "pearl",   name: "진주 목걸이", file: "necklace/pearl.svg" },
        { id: "star",    name: "별 목걸이",   file: "necklace/star.svg" },
        { id: "heart",   name: "하트 목걸이", file: "necklace/heart.svg", colors: ["#ff4f8b", "#b98cff", "#4dabf7", "#ffd34d"] },
        { id: "rainbow", name: "무지개 구슬", file: "necklace/rainbow.svg" },
        { id: "choker",  name: "리본 초커",   file: "necklace/choker.svg", colors: ["#b98cff", "#ff4f8b", "#4dabf7", "#2b1d16"] },
        { id: "flower",  name: "꽃 목걸이",   file: "necklace/flower.svg" },
        { id: "butterfly", name: "나비 목걸이", file: "necklace/butterfly.svg", colors: ["#4dabf7", "#ff7eb6", "#b98cff", "#ffd34d", "#51cf66", "#ff6b6b"] },
        { id: "moon",      name: "달 목걸이",   file: "necklace/moon.svg",      colors: ["#ffd34d", "#c9c9d6", "#ff8cc0", "#b98cff"] },
        { id: "ribbon",    name: "리본 목걸이", file: "necklace/ribbon.svg",    colors: ["#ff7eb6", "#b98cff", "#4dabf7", "#ff6b6b", "#ffd34d", "#51cf66"] },
        { id: "gem",       name: "보석 목걸이", file: "necklace/gem.svg",       colors: ["#e64980", "#9775fa", "#4dabf7", "#20c997", "#ff6b6b", "#ffd34d"] },
        { id: "candy",     name: "사탕 목걸이", file: "necklace/candy.svg" },
        { id: "crown",     name: "왕관 목걸이", file: "necklace/crown.svg" },
      ],
    },
    {
      id: "earring", name: "귀걸이", pick: "zero-or-one", order: 70, thumb: "face", default: [],
      items: [
        { id: "heart",      name: "하트",   file: "earring/heart.svg", colors: ["#ff4f8b", "#b98cff", "#4dabf7"] },
        { id: "star",       name: "별",     file: "earring/star.svg" },
        { id: "pearl",      name: "진주",   file: "earring/pearl.svg" },
        { id: "strawberry", name: "딸기",   file: "earring/strawberry.svg" },
        { id: "flower",     name: "꽃",     file: "earring/flower.svg", colors: ["#b98cff", "#ff8cc0", "#ffd34d"] },
        { id: "hoop",       name: "링",     file: "earring/hoop.svg" },
        { id: "butterfly",  name: "나비",   file: "earring/butterfly.svg", colors: ["#4dabf7", "#ff7eb6", "#b98cff", "#ffd34d", "#51cf66"] },
        { id: "moon",       name: "달",     file: "earring/moon.svg",      colors: ["#ffd34d", "#c9c9d6", "#ff8cc0", "#b98cff"] },
        { id: "ribbon",     name: "리본",   file: "earring/ribbon.svg",    colors: ["#ff7eb6", "#b98cff", "#4dabf7", "#ff6b6b", "#ffd34d"] },
        { id: "gem",        name: "보석",   file: "earring/gem.svg",       colors: ["#9775fa", "#e64980", "#4dabf7", "#20c997", "#ff6b6b", "#ffd34d"] },
        { id: "cherry",     name: "체리",   file: "earring/cherry.svg" },
        { id: "tassel",     name: "술",     file: "earring/tassel.svg",    colors: ["#ff4f8b", "#b98cff", "#4dabf7", "#ffd34d", "#51cf66", "#ff922b"] },
      ],
    },
    {
      id: "glasses", name: "안경", pick: "zero-or-one", order: 65, thumb: "face", default: [],
      colors: ["#ff4f8b", "#b98cff", "#4dabf7", "#ffd34d", "#51cf66", "#ff922b", "#e8b84a", "#2b1d16"],
      items: [
        { id: "round",      name: "동그란 안경", file: "glasses/round.svg" },
        { id: "heart",      name: "하트 안경",   file: "glasses/heart.svg" },
        { id: "star",       name: "별 안경",     file: "glasses/star.svg" },
        { id: "cateye",     name: "고양이 안경", file: "glasses/cateye.svg" },
        { id: "sunglasses", name: "선글라스",    file: "glasses/sunglasses.svg", colors: ["#2b1d16", "#ff4f8b", "#b98cff", "#4dabf7", "#ffd34d", "#f1f3f5"] },
        { id: "square",     name: "네모 안경",   file: "glasses/square.svg" },
      ],
    },
    {
      // 장갑: 팔 위, 팔찌 아래. 색 16가지
      id: "gloves", name: "장갑", pick: "zero-or-one", order: 22, default: [], thumbBox: "56 320 92 140",
      colors: ["#f8f6f0", "#fff3bf", "#ffd34d", "#ffa94d", "#ff6b6b", "#e8344e", "#ff7eb6", "#ffb3d1", "#b98cff", "#d0bfff", "#74c0fc", "#4c6ef5", "#38d9a9", "#a9e34b", "#c9c9d6", "#343a40"],
      items: [
        { id: "long",  name: "긴 장갑",     file: "gloves/long.svg" },
        { id: "elbow", name: "팔꿈치 장갑", file: "gloves/elbow.svg" },
        { id: "short", name: "짧은 장갑",   file: "gloves/short.svg" },
        { id: "lace",  name: "레이스 장갑", file: "gloves/lace.svg" },
      ],
    },
    {
      id: "bracelet", name: "팔찌", pick: "zero-or-one", order: 25, default: [], thumbBox: "75 394 52 52",
      items: [
        { id: "beads",  name: "구슬 팔찌", file: "bracelet/beads.svg",  colors: ["#ff7eb6", "#b98cff", "#4dabf7", "#ffd34d", "#51cf66", "#ff6b6b"] },
        { id: "pearl",  name: "진주 팔찌", file: "bracelet/pearl.svg" },
        { id: "charm",  name: "하트 팔찌", file: "bracelet/charm.svg",  colors: ["#ff4f8b", "#b98cff", "#4dabf7", "#ffd34d"] },
        { id: "bangle", name: "금 팔찌",   file: "bracelet/bangle.svg", colors: ["#ffc928", "#c9c9d6", "#ff7eb6", "#b98cff", "#4dabf7"] },
        { id: "flower", name: "꽃 팔찌",   file: "bracelet/flower.svg", colors: ["#ff8cc0", "#b98cff", "#ffd34d", "#74c0fc", "#fff"] },
        { id: "ribbon", name: "리본 팔찌", file: "bracelet/ribbon.svg", colors: ["#b98cff", "#ff7eb6", "#4dabf7", "#ff6b6b", "#ffd34d"] },
      ],
    },
    {
      id: "headwear", name: "장식", pick: "zero-or-one", order: 80, default: [],
      items: [
        { id: "ribbon",    name: "리본",     file: "headwear/ribbon.svg",    colors: ["#ff4f8b", "#ffd34d", "#4dabf7", "#b98cff", "#fff"] },
        { id: "crown",     name: "왕관",     file: "headwear/crown.svg" },
        { id: "headband",  name: "머리띠",   file: "headwear/headband.svg",  colors: ["#7cc8ff", "#ff8cc0", "#ffd34d", "#2b1d16"] },
        { id: "flowerpin", name: "꽃핀",     file: "headwear/flowerpin.svg", colors: ["#ffb3d1", "#ffd34d", "#b98cff"] },
        { id: "bunny",     name: "토끼 귀",  file: "headwear/bunny.svg" },
        { id: "hat",       name: "밀짚모자", file: "headwear/hat.svg" },
      ],
    },
    {
      id: "background", name: "배경", pick: "one", order: 0, default: ["stage"],
      items: [
        { id: "stage",  name: "무대",   file: "background/stage.svg" },
        { id: "sea",    name: "바닷가", file: "background/sea.svg" },
        { id: "flower", name: "꽃밭",   file: "background/flower.svg" },
        { id: "space",  name: "우주",   file: "background/space.svg" },
        { id: "castle", name: "성",     file: "background/castle.svg" },
        { id: "underwater", name: "바닷속",   file: "background/underwater.svg" },
        { id: "snow",       name: "눈 나라",  file: "background/snow.svg" },
        { id: "candy",      name: "사탕 나라", file: "background/candy.svg" },
        { id: "rainbow",    name: "무지개",   file: "background/rainbow.svg" },
        { id: "forest",     name: "숲 속",    file: "background/forest.svg" },
        { id: "night",      name: "밤하늘",   file: "background/night.svg" },
        { id: "room",       name: "내 방",    file: "background/room.svg" },
        { id: "park",       name: "놀이공원", file: "background/park.svg" },
      ],
    },
  ],
};

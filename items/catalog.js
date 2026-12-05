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
      colors: ["#6b3e26", "#2b1d16", "#e8b84a", "#ff8cc0", "#9b6bd8", "#5fa8e8", "#c9c9d6"],
      items: [
        { id: "long",     name: "긴 생머리", file: "hair/long.svg" },
        { id: "twin",     name: "양갈래",   file: "hair/twin.svg" },
        { id: "ponytail", name: "포니테일", file: "hair/ponytail.svg" },
        { id: "bob",      name: "단발",     file: "hair/bob.svg" },
        { id: "bun",      name: "똥머리",   file: "hair/bun.svg" },
        { id: "curly",    name: "곱슬머리", file: "hair/curly.svg" },
      ],
    },
    {
      id: "outfit", name: "옷", pick: "one", order: 20, default: ["princess"],
      items: [
        { id: "princess", name: "공주 드레스", file: "outfit/princess.svg", colors: ["#ff7eb6", "#b98cff", "#7cc8ff", "#ffd34d", "#ff6b6b", "#69db7c"] },
        { id: "hanbok",   name: "한복",       file: "outfit/hanbok.svg",   colors: ["#ff5c8a", "#4dabf7", "#9775fa", "#ff922b", "#51cf66"] },
        { id: "onepiece", name: "원피스",     file: "outfit/onepiece.svg", colors: ["#7cc8ff", "#ff8cc0", "#ffd34d", "#b98cff", "#69db7c"] },
        { id: "overalls", name: "멜빵바지",   file: "outfit/overalls.svg", colors: ["#5b8fd6", "#ff8cc0", "#ffa94d", "#69db7c"] },
        { id: "pajama",   name: "잠옷",       file: "outfit/pajama.svg",   colors: ["#b9a4ff", "#7cc8ff", "#ff8cc0", "#69db7c"] },
        { id: "ballet",   name: "발레복",     file: "outfit/ballet.svg",   colors: ["#ffb3d1", "#b9a4ff", "#8fd3ff", "#fff3b0"] },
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
      ],
    },
  ],
};

/* 상수 정의 */

// 애니메이션을 구현하기 위한 상수 값
// 꽃의 생명 주기를 5초로 정했고, 그 중 꽃이 피어나는 과정을 1초 동안, 소멸하는 과정을 4초 동안 진행한다.
const CYCLE_DURATION = 5000;  // 전체 생명 주기
const BLOOM_PHASE = 0.2;      // 전체 생명 주기에서 꽃이 피어나는 단계가 차지하는 비율 (0.2 = 5초 중 1초)
const SPREAD_DISTANCE = 200;  // 소멸 단계에서 꽃잎이 퍼져나가는 최대 거리 (픽셀)

// 꽃에 관한 상수 값들
// 꽃의 색상 팔레트를 사전에 배열로 정의해 둔다. 배열의 요소는 [꽃술, 꽃잎1, 꽃잎2, 꽃잎3, 꽃잎4, 꽃잎5] 순서로 저장되어 있다.
const FLOWER_PALLETE = [
  ["#FA003F", "#FF4B33", "#FF6B53", "#FF8B73", "#FFAB93", "#FFCBB3"], // 빨강 계열
  ["#E05263", "#e15b64", "#e67c82", "#eb9ca1", "#f0bdc0", "#f5dedf"], // 분홍 계열
  ["#FBA102", "#fbb26d", "#fcc38d", "#fdd4ad", "#fee5cd", "#fff6ed"], // 주황 계열
  ["#5C3BE8", "#305CDE", "#5a7ce6", "#839cee", "#adc0f6", "#d6e0fb"], // 파랑 계열
  ["#AC8EFF", "#BDB3FB", "#cecbfa", "#dfe3f9", "#effbf8", "#ffffff"]  // 보라 계열
];

const PETAL_SIZES = [150, 120, 100, 80, 50];  // 꽃잎의 초기 크기
const PETALS_COUNT = 16;   // 꽃잎 개수

// 배경 타일에 관한 상수 값들
const BASE_TILE_COLORS = ["#abbd83", "#849b87"]; // 배경 타일의 기준 색상이다. 이 색상 값에 시간에 따른 밝기의 변화를 적용한다.

/* 전역 변수 */

let currentFlowerPalettes = []; // 두 꽃의 색상 팔레트 저장
let lastCycleIndex = -1;        // 5초 주기로 생명 주기를 반복하기 위해, 새로운 주기로 변경되었는지 알아내기 위한 변수

/* 도형을 그리는 함수들 */

/**
 * 주어진 좌표를 중심으로 꽃을 그린다.
 * BLOOM_PHASE 비율만큼 피어났다가, 이후 흩어지며 사라진다.
 * 
 * @param {number} centerX 꽃의 중심 좌표 (x)
 * @param {number} centerY 꽃의 중심 좌표 (y)
 * @param {number} progress 0.0 ~ 1.0 사이의 진행률
 * @param {string[]} palette 현재 적용할 색상 팔레트 배열
 * @param {number} direction 회전 방향 (1: 시계방향, -1: 반시계 방향)
 */
function drawFlower(centerX, centerY, progress, palette, direction) {
  push(); // 현재 적용한 transform 및 색상 등의 스타일 변화를 함수 외부에서 영향받지 않도록 한다.
  noStroke(); 
  translate(centerX, centerY); // 좌표계의 원점을 꽃의 중심 좌표로 설정한다.

  // 꽃이 회전하면서 피어나고 사라지도록 전체 좌표계를 회전시킨다.
  rotate(progress * TWO_PI * direction); // 진행도에 따라 한바퀴 돌도록 구현했으며, direction을 통해 회전 방향을 설정할 수 있다.

  let coreColor = palette[0];
  let basePetalsRadius = 250;  // 꽃잎이 중심으로부터 떨어진 거리.

  // 바깥쪽 꽃잎부터 안쪽으로 그린다
  for (let i = 0; i < 5; i++) {
    let petalIndex = i + 1; 
    let petalColorHex = palette[petalIndex];
    let originalSize = PETAL_SIZES[i];
    
    let currentRadius, currentSize, currentAlpha;

    if (progress < BLOOM_PHASE) {
      // [Phase 1: 피어나는 단계]
      // progress가 0 ~ BLOOM_PHASE 사이일 때, 0 ~ 1 사이 값으로 변환
      let localProgress = map(progress, 0, BLOOM_PHASE, 0, 1);
      
      // 중심(0) -> 원래 위치(basePetalsRadius)
      currentRadius = basePetalsRadius * localProgress;
      // 크기: 0 -> 원래 크기
      currentSize = originalSize * localProgress;
      // 투명도: 0 -> 255 (나타남)
      currentAlpha = 255 * localProgress;

    } else {
      // [Phase 2: 흩어지는 단계]
      // progress가 BLOOM_PHASE ~ 1 사이일 때, 0 ~ 1 사이 값으로 변환
      let localProgress = map(progress, BLOOM_PHASE, 1, 0, 1);
      
      // 원래 위치 -> 원래 위치 + SPREAD_DISTANCE (더 밖으로)
      currentRadius = basePetalsRadius + (localProgress * SPREAD_DISTANCE);
      // 크기: 원래 크기 -> 0
      currentSize = originalSize * (1 - localProgress);
      // 투명도: 255 -> 0 (사라짐)
      currentAlpha = 255 * (1 - localProgress);
    }

    let c = color(petalColorHex);
    c.setAlpha(currentAlpha); // 꽃잎의 색상에 투명도를 적용한다.
    fill(c);

    push();
    rotate(radians(i * 15));  // 각각의 꽃잎이 자연스럽게 연결되도록 서로 회전시킨다.

    /* 
    꽃잎 그리기 : 
    중심에서 일정한 거리로 떨어진 원을 회전하면서 그린다.
    */
    for(let j = 0; j < PETALS_COUNT; j++) {
      push();
      rotate(TWO_PI * j / PETALS_COUNT);
      circle(currentRadius, 0, currentSize);
      pop();
    }
    pop();

    basePetalsRadius -= 50;
  }

  /*
  꽃술 그리기
  */
  rotate(-progress * TWO_PI * direction);  // 꽃술은 꽃잎과 달리 회전하지 않으므로, 함수의 첫 부분에서 회전했던 각도만큼 반대로 회전해 항상 같은 각도로 고정한다.

  // 꽃이 피어나는 단계에서는 꽃술도 점점 커져야 한다.
  let coreSize = 100;
  if (progress < BLOOM_PHASE) {
     let localProgress = map(progress, 0, BLOOM_PHASE, 0, 1);
     coreSize = 100 * localProgress;
  }

  fill(coreColor);
  circle(0, 0, coreSize); 
  
  pop();
}

/**
 * 배경에 격자를 그린다.
 * 
 * @param {p5.Color[]} tileColors [색상1, 색상2] 형태의 배열
 */
function drawTile(tileColors) {
  push(); // 이번에 적용한 색상 값이 함수 외부에 영향을 주지 않도록 push() ~ pop()으로 분리한다.
  rectMode(CORNERS);
  noStroke();
  
  const latticeSize = 100;
  const rows = 4; 
  const cols = 6; 

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      let colorIndex = (row % 2 + col) % 2; // 이번 격자에 어떤 색을 사용할지 계산한다. 2가지 색이 교대로 나타나는게 목표.
      
      fill(tileColors[colorIndex]);
      
      let x = col * latticeSize;
      let y = row * latticeSize;
      
      rect(x, y, x + latticeSize, y + latticeSize);
    }
  }
  pop();
}

/* P5.js 프로젝트 구조 */

function setup() {
  // 고해상도 디스플레이에서 실제 설정된 캔버스 크기와 결과물의 크기가 달라질 수 있다. 입력한 픽셀 크기 그대로 나오게 하기 위해 스케일을 1로 설정한다.
  pixelDensity(1);
  createCanvas(600, 400);
  frameRate(60);
  
  // 초기 색상 팔레트 설정
  currentFlowerPalettes = [
    random(FLOWER_PALLETE),
    random(FLOWER_PALLETE)
  ];
}

function draw() {
  // 1. 시간에 따른 애니메이션을 구현하기 위한 변수 계산
  // 현재 생명 주기 내에서 흐른 시간과, 몇 번째 생명 주기인지, 그리고 이번 생명 주기의 진행도를 계산한다.
  let currentTime = millis();
  let currentCycleIndex = floor(currentTime / CYCLE_DURATION);
  
  // map을 사용해 현재 주기에서 경과한 시간을 0~1 사이의 진행도 값으로 계산한다.
  let elapsedTimeInCycle = currentTime % CYCLE_DURATION; // 현재 생명 주기에서 시간이 얼마나 흘렀는지를 계산한다.
  let rawProgress = map(elapsedTimeInCycle, 0, CYCLE_DURATION, 0, 1); // 0 ~ 1 사이의 진행도 값으로 매핑한다.
  
  // 2. 새로운 생명 주기가 시작할 때, 두 꽃의 색상 팔레트를 새로 선택한다.
  if (currentCycleIndex > lastCycleIndex) {
    currentFlowerPalettes = [
      random(FLOWER_PALLETE),
      random(FLOWER_PALLETE)
    ];
    lastCycleIndex = currentCycleIndex;
  }
  
  // 3. 배경의 격자 색상이 시간에 따라 밝아졌다가 어두워지도록 한다.
  // 5초 주기의 sin함수 파동을 만든다. 기준 색상에서 점점 밝아지다가, 다시 기준 색으로 돌아온 뒤 어두워지고, 다시 기준 색으로 돌아오는 과정을 반복한다.
  let brightnessOffset = sin(rawProgress * TWO_PI); 
  let bgCol1 = color(BASE_TILE_COLORS[0]);
  let bgCol2 = color(BASE_TILE_COLORS[1]);
  
  // 기준 색상과 밝기 색상을 lerp함수를 통해 섞는다.
  let mixColor = brightnessOffset > 0 ? color(255) : color(0); // sin함수 파동에서, 양수인 부분에는 밝은 색을, 음수인 부분에는 어두운 색을 섞는다.
  // 두 색상이 섞이는 정도. lerp(a, b, amt)에서 amt < 0.5라면 a에 더 가깝게 섞인다.
  // 밝아지거나 어두워지더라도 기존 격자의 색상이 어느정도 유지되도록 하기 위해, 기준 색에 가깝게 섞는다.
  let mixAmount = abs(brightnessOffset) * 0.3; 
  
  let finalBg1 = lerpColor(bgCol1, mixColor, mixAmount);
  let finalBg2 = lerpColor(bgCol2, mixColor, mixAmount);

  // lerp를 통해 만든 색상으로 배경의 격자 타일을 그린다.
  drawTile([finalBg1, finalBg2]);

  // 4. (0,0)좌표와 (600,400)좌표에 꽃을 그린다.
  drawFlower(0, 0, rawProgress, currentFlowerPalettes[0], 1);
  drawFlower(600, 400, rawProgress, currentFlowerPalettes[1], -1);
}

/**
 * 키보드 입력 처리 함수 (GIF로 저장하기 위해서 필요하다.)
 */
function keyPressed() {
  switch (keyCode) {
    case KeyCode_S:
      saveGif("p5-js assignment4", 10);
      break;
    default:
      break;
  }
}
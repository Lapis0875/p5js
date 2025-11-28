// Pallete
const COLOR_WALL = "#935732";
const COLOR_WALL_BOTTOM = "#996244";
const COLOR_CLOTH = "#82C8E5";
const COLOR_CLOTH_SHADE = "#678DC6";
const COLOR_THREAD = "#FFFEF2";
const COLOR_THREAD_SHADE = "#D3D3D3";
const COLOR_SKIN = "#F9DED7";
const COLOR_SKIN_SHADE = "#F6D3BD";
const COLOR_HAIR = "#313131";
const COLOR_GLASSES = "#242424";
const COLOR_LIPS = "#c14b4b";
const COLOR_MOUTH = "#d65b5b";
const COLOR_SKY_DAYTIME = "#acfdff";
const COLOR_SKY_NIGHTTIME = "#070B34";
const COLOR_ROOM_LIGHT = "#ece1bc";
const COLOR_STAR = "#FFDF00";
const COLOR_SHINE = "#FDCC0D";

// Config Constants
const ME_HEAD_SIZE = 150;
const ME_BODY_HEIGHT = 220;
const ME_BODY_WIDTH = 150;
const TIE_THICKNESS = 2;
const TIE_KNOT_DIAMETER = 4;
const TIE_HEIGHT = 50;
const ME_ARM_WIDTH = 30;
const ME_ARM_HEIGHT = 100;

const GLASS_MAX_DIFF = -6;
const GLASS_DY = 0.2;

// KeyCodes
const KeyCode_SPACE = 32;
const KeyCode_H = 72;
const KeyCode_R = 82;
const KeyCode_S = 83;

// State variables
let isNight = false;
let glassMove = false;
let glassMovedYPos = 0;
let glassDirection = -1;
let hoodOn = false;

// Objects

// Static (애니메이션 X)

function drawWall() {
  rectMode(CORNER);
  noStroke();
  fill(COLOR_WALL_BOTTOM);
  rect(0, 350, 600, 50);
  fill(COLOR_WALL);
  rect(0, 340, 600, 20);
}

// Dynamic (애니메이션 구현)

/**
 * 주어진 좌표를 기준으로 안경을 그린다.
 * 기준 좌표는 안경의 코 부분.
 * @param {number} x 
 * @param {number} y 
 */
function drawGlasses(x, y) {
  fill(COLOR_GLASSES);
  noStroke();
  quad(x - 60, y, x - 45, y + 20, x - 20, y + 20, x, y);
  quad(x + 60, y, x + 45, y + 20, x + 20, y + 20, x, y);
  stroke(COLOR_THREAD);
  strokeWeight(2);
  line(x - 25, y, x - 35, y + 20);
  line(x - 20, y, x - 30, y + 20);
  line(x + 35, y, x + 25, y + 20);
  line(x + 30, y, x + 20, y + 20);
}

/**
 * 주어진 좌표에 머리를 그린다.
 * @param {number} x 
 * @param {number} y 
 */
function drawHead(x, y) {
  let HEAD_SIZE = ME_HEAD_SIZE - 25;
  let HAIR_SIZE = HEAD_SIZE + 10;

  if (hoodOn) {
    fill(COLOR_CLOTH);
    stroke(COLOR_CLOTH_SHADE);
    ellipse(x, y + 10, ME_HEAD_SIZE, ME_HEAD_SIZE + 45);
    fill(COLOR_CLOTH_SHADE);
    noStroke();
    ellipse(x, y + 10, ME_HEAD_SIZE - 20, ME_HEAD_SIZE + 25);
    let neck_y = y + 100;
    fill(COLOR_SKIN_SHADE);
    stroke(COLOR_CLOTH_SHADE);
    arc(x, neck_y, ME_HEAD_SIZE / 2, ME_HEAD_SIZE, PI + QUARTER_PI, -QUARTER_PI, PIE);
  }

  // 귀
  noStroke();
  fill(COLOR_SKIN);
  circle(x - HEAD_SIZE / 2 - 5, y + 10, 20);
  circle(x + HEAD_SIZE / 2 + 5, y + 10, 20);
  fill(COLOR_SKIN_SHADE);
  circle(x - HEAD_SIZE / 2, y + 10, 12);
  circle(x + HEAD_SIZE / 2, y + 10, 12);

  // 머리
  fill(COLOR_SKIN);
  stroke(COLOR_SKIN);
  circle(x, y, HEAD_SIZE);

  // 머리카락
  fill(COLOR_HAIR);
  stroke(COLOR_HAIR);
  strokeWeight(2);
  arc(x, y, HAIR_SIZE, HAIR_SIZE, 17 / 16 * PI, PI + HALF_PI, CHORD);
  arc(x - HAIR_SIZE / 2, y - HAIR_SIZE / 2, HAIR_SIZE, HAIR_SIZE, 0, 9 / 16 * PI, CHORD);
  arc(x, y, HAIR_SIZE, HAIR_SIZE, PI + HALF_PI, 0, CHORD);
  arc(x + HAIR_SIZE / 2, y - HAIR_SIZE / 2, HAIR_SIZE, HAIR_SIZE, HALF_PI, PI, CHORD);

  // Glasses
  drawGlasses(x, y + 5 + glassMovedYPos);
  if (glassMove) {
    glassMovedYPos += glassDirection * GLASS_DY;
    if (glassMovedYPos <= GLASS_MAX_DIFF)
      glassDirection *= -1;
    if (glassMovedYPos >= 0) {
      glassMove = false;
      glassMovedYPos = 0;
      glassDirection = -1;

    }
  }

  fill(COLOR_MOUTH);
  stroke(COLOR_LIPS);
  ellipse(x, y + 45, 30, 5);
}

/**
 * 주어진 좌표를 기준으로 후드티 끈을 그린다.
 * @param {number} x 
 * @param {number} y 
 */
function drawTie(x, y) {
  rect(x, y, TIE_THICKNESS, TIE_HEIGHT);
  circle(x, y + TIE_HEIGHT / 2, TIE_KNOT_DIAMETER);
}

/**
 * 주어진 좌표에 몸을 그린다.
 * @param {number} x 
 * @param {number} y 
 */
function drawBody(x, y) {
  noStroke();
  fill(COLOR_CLOTH);
  // 몸통
  circle(x, y, ME_BODY_WIDTH);  // 몸통 윗부분
  rect(x, y + ME_BODY_HEIGHT / 2, ME_BODY_WIDTH, ME_BODY_HEIGHT); // 몸통 아랫부분
  noStroke();
  rect(x, y, ME_BODY_WIDTH, 5); // 몸통 윗부분(원)과 겹치는 부분의 테두리 지우기

  // 주머니
  stroke(COLOR_CLOTH_SHADE);
  strokeWeight(2);
  fill(COLOR_CLOTH);
  rect(x, y + 100, ME_BODY_WIDTH / 2, 50);
  
  // 후드티 끈 2개
  fill(COLOR_THREAD);
  noStroke();
  drawTie(x - ME_BODY_WIDTH / 6, y + ME_BODY_HEIGHT / 16);
  drawTie(x + ME_BODY_WIDTH / 6, y + ME_BODY_HEIGHT / 16);
  
  // 후드
  if (!hoodOn) {
    fill(COLOR_CLOTH);
    stroke(COLOR_CLOTH_SHADE);
    arc(x, y + 20, ME_HEAD_SIZE * 1.3, ME_HEAD_SIZE * 1.5, PI + QUARTER_PI, -QUARTER_PI, PIE);
  }
  fill(COLOR_SKIN_SHADE);
  stroke(COLOR_CLOTH_SHADE);
  arc(x, y, ME_HEAD_SIZE / 2, ME_HEAD_SIZE, PI + QUARTER_PI, -QUARTER_PI, PIE);
}

/**
 * 주어진 좌표를 기준 좌표로 해 왼쪽 팔 부분을 그린다.
 * @param {number} x 
 * @param {number} y 
 */
function drawLeftArm(x, y) {
  rectMode(CENTER);
  noStroke();
  fill(COLOR_SKIN);
  stroke(COLOR_SKIN_SHADE);
  circle(x, y + ME_ARM_HEIGHT / 2, ME_ARM_WIDTH);
  noStroke();
  fill(COLOR_CLOTH);
  rect(x, y, ME_ARM_WIDTH, ME_ARM_HEIGHT);
  circle(x + ME_ARM_WIDTH / 2, y - ME_ARM_HEIGHT / 2, ME_ARM_WIDTH * 2);
}

/**
 * 주어진 좌표를 기준 좌표로 해 오른쪽 팔 부분을 그린다.
 * @param {number} x 
 * @param {number} y 
 */
function drawRightArm(x, y) {
  rectMode(CENTER);
  fill(COLOR_SKIN);
  stroke(COLOR_SKIN_SHADE);
  circle(x, y + ME_ARM_HEIGHT / 2, ME_ARM_WIDTH);
  noStroke();
  fill(COLOR_CLOTH);
  rect(x, y, ME_ARM_WIDTH, ME_ARM_HEIGHT);
  circle(x - ME_ARM_WIDTH / 2, y - ME_ARM_HEIGHT / 2, ME_ARM_WIDTH * 2);
}

/**
 * 주어진 좌표를 기준으로 나를 그린다.
 * @param {number} x 
 * @param {number} y 
 */
function drawMe(x, y) {
  rectMode(CENTER);
  // 왼쪽 팔
  drawLeftArm(x - ME_BODY_WIDTH / 2 - ME_ARM_WIDTH/ 2, y + 50);
  // 오른쪽 팔
  drawRightArm(x + ME_BODY_WIDTH / 2 + ME_ARM_WIDTH / 2, y + 50);
  drawBody(x, y);
  drawHead(x, y - 100);
}

function drawBackground() {
  if (isNight) {
    background(COLOR_SKY_NIGHTTIME);
    // 별 그리기
    fill(COLOR_STAR);
    stroke(COLOR_SHINE);
    strokeWeight(1.2);
    /*
    let xPos, yPos, starSize;
    for (let i = 0; i < 10; i++) {
      xPos = random(10, width - 10);
      yPos = random(10, height - 10);
      starSize = random(30, 100);
      circle(xPos, yPos, starSize);
    }
    */
  } else {
    background(COLOR_SKY_DAYTIME);
    // 구름 그리기
    fill(COLOR_THREAD);
    stroke(COLOR_THREAD_SHADE);
    strokeWeight(2.5);
    ellipse(90, 100, 100, 50);
    ellipse(280, 30, 70, 30);
    ellipse(470, 70, 120, 70);
  }
}

function displayKeybinds() {
  fill(255);
  textSize(14);
  textAlign(LEFT, CENTER);
  stroke(0);
  strokeWeight(0.5);
  text("space: 낮/밤 전환 | shift: 선글라스 올리기 | r: 초기화\nh: 후드 쓰기/벗기 | (밤일 때) 마우스 좌클릭: 별 그리기 | s: 저장(10초)", 210, 380, 400, 200);
}

function setup() {
  // 고해상도 디스플레이에서 실제 설정된 캔버스 크기와 결과물의 크기가 달라질 수 있음. 입력한 픽셀 크기 그대로 나오게 하기 위해 스케일을 1로 설정.
  pixelDensity(1);
  createCanvas(600, 400);
  drawBackground();
}

function draw() {
  drawBackground();
  if (mouseIsPressed) {
    if (isNight) {
      fill(COLOR_STAR);
      stroke(COLOR_SHINE);
      circle(mouseX, mouseY, random(10, 50));
    }
  }
  drawWall(); // 난간 그리기
  drawMe(300, 245); // 나 그리기
  displayKeybinds();  // 가능한 상호작용 표시하기
}

/**
 * 키보드 입력 처리 (1회성)
 */
function keyPressed() {
  switch (keyCode) {
    case KeyCode_SPACE:
      isNight = !isNight;
      break;
    case SHIFT:
      glassMove = true;
      glassMovedYPos = 0;
      glassDirection = -1;
      break;
    case KeyCode_H:
      hoodOn = !hoodOn;
      break;
    case KeyCode_R:
      // 변수 초기화
      // 밤 여부
      isNight = false;
      // 안경 움직임 관련
      glassMove = false;
      glassMovedYPos = 0;
      glassDirection = -1;
      // 후드 여부
      hoodOn = false;
      break;
    case KeyCode_S:
      saveGif("p5-js assignment3", 10, {delay: 2, });
      break;
    default:
      break;
  }
}

/**
 * 마우스 입력 처리 (1회성)
 */
function mousePressed() {

}

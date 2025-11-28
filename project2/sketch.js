// Colors Pallete
const Pallete = {
  Wall: {
    WALL: "#FFFDD1",
    BOTTOM: "#D4CAA3"
  },
  Me: {
    CLOTH: "#82C8E5",
    CLOTH_SHADE: "#678DC6",
    THREAD: "#FFFEF2",
    THREAD_SHADE: "#D3D3D3",
    SKIN: "#F9DED7",
    SKIN_SHADE: "#F6D3BD",
    HAIR: "#313131",
    GLASSES: "#242424",
    LIPS: "#c14b4b",
    MOUTH: "#d65b5b"
  },
  Outside: {
    DAY_SKY: "#acfdff",
    NIGHT_SKY: "#070B34",
    ROOM_LIGHT: "#ece1bc",
    STAR: "#855988",
    BUILDING: "#60616c"
  }
}

// Config Values
const Config = {
  Me: {
    Head: {
      SIZE: 150
    },
    Body: {
      HEIGHT: 220,
      WIDTH: 150,
      Tie: {
        THICKNESS: 2,
        KNOT_DIAMETER: 4,
        HEIGHT: 50
      }
    },
    Arm: {
      WIDTH: 30,
      HEIGHT: 100
    }
  },
  Outside: {
    
  }
}

// Objects

/**
 * 주어진 좌표를 기준으로 안경을 그린다.
 * 기준 좌표는 안경의 코 부분.
 * @param {*} x 
 * @param {*} y 
 */
function draw_glasses(x, y) {
  fill(Pallete.Me.GLASSES);
  noStroke();
  quad(x - 60, y, x - 45, y + 20, x - 20, y + 20, x, y);
  quad(x + 60, y, x + 45, y + 20, x + 20, y + 20, x, y);
  stroke(Pallete.Me.THREAD);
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
function draw_head(x, y) {
  let HEAD_SIZE = Config.Me.Head.SIZE - 25;
  let HAIR_SIZE = HEAD_SIZE + 10;

  // Ear
  noStroke();
  fill(Pallete.Me.SKIN);
  circle(x - HEAD_SIZE / 2 - 5, y + 10, 20);
  circle(x + HEAD_SIZE / 2 + 5, y + 10, 20);
  fill(Pallete.Me.SKIN_SHADE);
  circle(x - HEAD_SIZE / 2, y + 10, 12);
  circle(x + HEAD_SIZE / 2, y + 10, 12);

  // Head
  fill(Pallete.Me.SKIN);
  stroke(Pallete.Me.SKIN);
  circle(x, y, HEAD_SIZE);

  // Hair
  fill(Pallete.Me.HAIR);
  stroke(Pallete.Me.HAIR);
  strokeWeight(2);
  // TODO: 가르마 비율 조정하기
  arc(x, y, HAIR_SIZE, HAIR_SIZE, 17 / 16 * PI, PI + HALF_PI, CHORD);
  // TODO: 왜 얘만 삐져나오지?
  arc(x - HAIR_SIZE / 2, y - HAIR_SIZE / 2, HAIR_SIZE, HAIR_SIZE, 0, 9 / 16 * PI, CHORD);
  arc(x, y, HAIR_SIZE, HAIR_SIZE, PI + HALF_PI, 0, CHORD);
  arc(x + HAIR_SIZE / 2, y - HAIR_SIZE / 2, HAIR_SIZE, HAIR_SIZE, HALF_PI, PI, CHORD);

  // Glasses
  draw_glasses(x, y + 5);
  // Todo: Draw mouth
  fill(Pallete.Me.MOUTH);
  stroke(Pallete.Me.LIPS);
  ellipse(x, y + 45, 30, 5);
}

/**
 * 주어진 좌표에 몸을 그린다.
 * @param {number} x 
 * @param {number} y 
 */
function draw_body(x, y) {
  noStroke();
  // stroke(Pallete.Me.CLOTH_SHADE);
  // strokeWeight(2);
  fill(Pallete.Me.CLOTH);
  // Body
  circle(x, y, Config.Me.Body.WIDTH);
  rect(x, y + Config.Me.Body.HEIGHT / 2, Config.Me.Body.WIDTH, Config.Me.Body.HEIGHT); // 몸통
  noStroke();
  rect(x, y, Config.Me.Body.WIDTH, 5); // 몸통 윗부분(원)과 겹치는 부분의 테두리 지우기

  // Pocket
  stroke(Pallete.Me.CLOTH_SHADE);
  strokeWeight(2);
  fill(Pallete.Me.CLOTH);
  rect(x, y + 100, Config.Me.Body.WIDTH / 2, 50); // 몸통 윗부분(원)과 겹치는 부분의 테두리 지우기
  
  // Ties (후드티 끈 2개)
  fill(Pallete.Me.THREAD);
  noStroke();
  rect(x - Config.Me.Body.WIDTH / 6, y + Config.Me.Body.HEIGHT / 16, Config.Me.Body.Tie.THICKNESS, Config.Me.Body.Tie.HEIGHT);
  circle(x - Config.Me.Body.WIDTH / 6, y + Config.Me.Body.HEIGHT / 16 + Config.Me.Body.Tie.HEIGHT / 2, Config.Me.Body.Tie.KNOT_DIAMETER);
  rect(x + Config.Me.Body.WIDTH / 6, y + Config.Me.Body.HEIGHT / 16, Config.Me.Body.Tie.THICKNESS, Config.Me.Body.Tie.HEIGHT);
  circle(x + Config.Me.Body.WIDTH / 6, y + Config.Me.Body.HEIGHT / 16 + Config.Me.Body.Tie.HEIGHT / 2, Config.Me.Body.Tie.KNOT_DIAMETER);
  
  // Hood
  fill(Pallete.Me.CLOTH);
  stroke(Pallete.Me.CLOTH_SHADE);
  arc(x, y + 20, Config.Me.Head.SIZE * 1.3, Config.Me.Head.SIZE * 1.5, PI + QUARTER_PI, -QUARTER_PI, PIE);
  fill(Pallete.Me.SKIN_SHADE);
  stroke(Pallete.Me.CLOTH_SHADE);
  arc(x, y, Config.Me.Head.SIZE / 2, Config.Me.Head.SIZE, PI + QUARTER_PI, -QUARTER_PI, PIE);

}

function draw_left_arm(x, y) {
  rectMode(CENTER);
  noStroke();
  fill(Pallete.Me.SKIN);
  stroke(Pallete.Me.SKIN_SHADE);
  circle(x, y + Config.Me.Arm.HEIGHT / 2, Config.Me.Arm.WIDTH);
  noStroke();
  // stroke(Pallete.Me.CLOTH_SHADE);
  fill(Pallete.Me.CLOTH);
  rect(x, y, Config.Me.Arm.WIDTH, Config.Me.Arm.HEIGHT);
  // stroke(Pallete.Me.SKIN_SHADE);
  circle(x + Config.Me.Arm.WIDTH / 2, y - Config.Me.Arm.HEIGHT / 2, Config.Me.Arm.WIDTH * 2);
}

function draw_right_arm(x, y) {
  rectMode(CENTER);
  fill(Pallete.Me.SKIN);
  stroke(Pallete.Me.SKIN_SHADE);
  circle(x, y + Config.Me.Arm.HEIGHT / 2, Config.Me.Arm.WIDTH);
  noStroke();
  // stroke(Pallete.Me.CLOTH_SHADE);
  fill(Pallete.Me.CLOTH);
  rect(x, y, Config.Me.Arm.WIDTH, Config.Me.Arm.HEIGHT);
  circle(x - Config.Me.Arm.WIDTH / 2, y - Config.Me.Arm.HEIGHT / 2, Config.Me.Arm.WIDTH * 2);
}

/**
 * 주어진 좌표를 기준으로 나를 그린다.
 * @param {number} x 
 * @param {number} y 
 */
function draw_me(x, y) {
  rectMode(CENTER);
  // left
  draw_left_arm(x - Config.Me.Body.WIDTH / 2 - Config.Me.Arm.WIDTH / 2, y + 50);
  // right
  draw_right_arm(x + Config.Me.Body.WIDTH / 2 + Config.Me.Arm.WIDTH / 2, y + 50);
  draw_body(x, y);
  draw_head(x, y - 100);
}

function setup() {
  // 고해상도 디스플레이에서 실제 설정된 캔버스 크기와 결과물의 크기가 달라질 수 있음. 입력한 픽셀 크기 그대로 나오게 하기 위해 스케일을 1로 설정. (2025/10/16)
  pixelDensity(1);
  createCanvas(600, 400);
  background(Pallete.Outside.DAY_SKY);

  // Clouds
  fill(Pallete.Me.THREAD);
  stroke(Pallete.Me.THREAD_SHADE);
  strokeWeight(2.5);
  ellipse(90, 100, 100, 50);
  ellipse(280, 30, 70, 30);
  ellipse(470, 70, 120, 70);
  // 
  noStroke();
  rect(0, 350, 600, 50);
}

function draw() {
  draw_me(300, 245);
}

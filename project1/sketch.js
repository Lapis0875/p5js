/* Constants */
const CLEAN_WHITE = "#f2f3f4";
const INK_BLACK = "#212122";
const FLOWER_PALLETE = [
  ["#FA003F", "#FF4B33"],
  ["#E05263", "#e15b64"],
  ["#FBA102", "#fbb26d"],
  ["#F076B7", "#F0B1DB"],
  ["#DFB0D3", "#E4D0ED"],
  ["#5C3BE8", "#305CDE"],
  ["#AC8EFF", "#BDB3FB"],
];
const FLOWER_SIZES = [150, 120, 100, 80, 50];
const FLOWERS_COUNT = 8

/* Random Functions */

/**
 * Pick a random element from given array.
 * @param {Any[]} array Array object to pick element.
 * @returns A random element from given array.
 */
function random_from(array) {
  return array[Math.floor(Math.random() * array.length)];
}

/**
 * Pick a random integer from given range(base, limit)
 * @param {*} base lower-bound of range
 * @param {*} limit high-bound of range
 * @returns a random integer from range.
 */
function random_number(base, limit) {
  return base + Math.floor(Math.random() * (limit - base + 1));
}

/* Coordinate Rotation */

function rotate_coords(center_x, center_y, target_x, target_y, angle) {
  s = target_x - center_x
  t = target_y - center_y
  return [center_x + s * cos(angle) - t * sin(angle), center_y + s * sin(angle) + t * cos(angle)];
}

/* Object drawing wrapper functions */

/**
 * Draw a 'Flower' object.
 * @param {*} x flower's center coordinate (x)
 * @param {*} y flower's center coordinate (y)
 * @param {*} size flower's size value (core_size, petal_size)
 */
function draw_flower(x, y, size, fill_color, stroke_color) {
  // Draw Colored Circle.
  fill(fill_color);
  noStroke();
  // stroke(stroke_color);
  // strokeWeight(3.5);
  circle(x, y, size);
}

function draw_circular_flowers(center_x, center_y, x, y, size) {
  const [fill_color, stroke_color] = random_from(FLOWER_PALLETE);

  draw_flower(x, y, size, fill_color, stroke_color);
  for(let i = 1; i <= FLOWERS_COUNT; i++) {
    [s, t] = rotate_coords(center_x, center_y, x, y, HALF_PI / FLOWERS_COUNT * i);
    print("circular_flowers: ", s, t);
    draw_flower(s, t, size, fill_color, stroke_color);
  }
}

/* P5.js Project Structure */

function setup() {
  createCanvas(600, 400); // 과제 규격

  // 격자로 배경을 칠한다.
  const WIDTH = 100;
  const colors = ["	#abbd83", "#849b87"];
  rectMode(CORNERS);
  for (let y = 0; y < 400; y += 100) {
    for (let x = 0; x < 600; x += 100) {
      fill(colors[x / 100 % 2]);
      stroke(colors[(x / 100 + 1) % 2]);
      rect(x, y, x + WIDTH, y + WIDTH);
    }
    colors.reverse();
  }

  // 양 모서리에서 원형으로 꽃 그리기
  let RADIUS = 250;
  for (let i = 0; i < FLOWER_SIZES.length; i++) {
    draw_circular_flowers(0, 0, RADIUS, 0, FLOWER_SIZES[i]);
    RADIUS -= 50;
  }
  // fill("#790412");
  circle(0, 0, 100);
  
  RADIUS = 250;
  for (let i = 0; i < FLOWER_SIZES.length; i++) {
    draw_circular_flowers(600, 400, 600 - RADIUS, 400, FLOWER_SIZES[i]);
    RADIUS -= 50;
  }
  // fill("#790412");
  circle(600, 400, 100);
}

function draw() {
  // Nothing for now.
}

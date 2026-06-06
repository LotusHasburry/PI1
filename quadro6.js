let w, h;

function setup() {
  createCanvas(windowWidth, windowHeight);
  w = windowWidth;
  h = windowHeight;
}

function draw() {
  background(240, 245, 255);
  
  noStroke();
  fill(255, 150, 100);
  circle(w * 0.5, h * 0.5, min(w, h) * 0.45);
  
  fill(100, 130, 160, 200);
  triangle(w * -0.1, h * 1.1, w * 0.4, h * 0.35, w * 0.9, h * 1.1);
  
  fill(70, 100, 130, 220);
  triangle(w * 0.2, h * 1.1, w * 0.7, h * 0.25, w * 1.2, h * 1.1);
  
  fill(50, 75, 100);
  triangle(w * 0.05, h * 1.1, w * 0.5, h * 0.5, w * 0.95, h * 1.1);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  w = windowWidth;
  h = windowHeight;
}
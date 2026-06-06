let w, h;

function setup() {
  createCanvas(windowWidth, windowHeight);
  w = windowWidth;
  h = windowHeight;
}

function draw() {
  background(255, 210, 120);
  
  noStroke();
  fill(240, 100, 80);
  circle(w * 0.3, h * 0.5, min(w, h) * 0.35);
  
  fill(60, 40, 70);
  rect(w * 0.05, h * 0.4, w * 0.15, h * 0.6);
  rect(w * 0.45, h * 0.35, w * 0.18, h * 0.65);
  rect(w * 0.75, h * 0.45, w * 0.2, h * 0.55);
  
  fill(40, 25, 50);
  rect(w * -0.02, h * 0.5, w * 0.12, h * 0.5);
  rect(w * 0.18, h * 0.45, w * 0.16, h * 0.55);
  rect(w * 0.32, h * 0.55, w * 0.15, h * 0.45);
  rect(w * 0.6, h * 0.42, w * 0.18, h * 0.58);
  
  fill(255, 230, 150);
  rect(w * 0.22, h * 0.5, w * 0.02, h * 0.05);
  rect(w * 0.28, h * 0.53, w * 0.02, h * 0.05);
  rect(w * 0.49, h * 0.42, w * 0.02, h * 0.08);
  rect(w * 0.55, h * 0.47, w * 0.02, h * 0.08);
  rect(w * 0.64, h * 0.5, w * 0.02, h * 0.05);
  rect(w * 0.8, h * 0.52, w * 0.03, h * 0.04);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  w = windowWidth;
  h = windowHeight;
}
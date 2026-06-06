function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(25, 20, 30);
  translate(width / 2, height / 2);
  
  let raioMax = min(width, height) * 0.4;
  
  stroke(255, 140, 50, 100);
  strokeWeight(2);
  
  for (let a = 0; a < TWO_PI; a += PI / 12) {
    let x2 = cos(a) * raioMax;
    let y2 = sin(a) * raioMax;
    line(0, 0, x2, y2);
  }
  
  noStroke();
  fill(255, 210, 100);
  circle(0, 0, raioMax * 0.35);
  
  fill(255, 250, 220);
  circle(0, 0, raioMax * 0.2);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
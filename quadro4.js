function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(15, 25, 35);
  translate(width / 2, height / 2);
  
  let tam = min(width, height) * 0.4;
  
  stroke(240, 200, 80);
  strokeWeight( tam * 0.03);
  noFill();
  
  beginShape();
  vertex(-tam * 0.5, 0);
  bezierVertex(-tam * 0.2, -tam * 0.3, tam * 0.2, -tam * 0.3, tam * 0.5, 0);
  bezierVertex(tam * 0.2, tam * 0.3, -tam * 0.2, tam * 0.3, -tam * 0.5, 0);
  endShape();
  
  fill(240, 200, 80);
  circle(0, 0, tam * 0.3);
  
  fill(15, 25, 35);
  circle(0, 0, tam * 0.15);
  
  stroke(240, 200, 80);
  noFill();
  beginShape();
  vertex(-tam * 0.2, tam * 0.1);
  vertex(-tam * 0.2, tam * 0.4);
  vertex(0, tam * 0.4);
  endShape();
  
  arc(tam * 0.2, tam * 0.1, tam * 0.3, tam * 0.3, 0, HALF_PI);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
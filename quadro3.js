function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(135, 206, 235); 

  fill(34, 139, 34);
  noStroke();
  rect(0, 300, 400, 100);

  fill(222, 184, 135);
  stroke(0);
  strokeWeight(2);
  rect(100, 180, 200, 120);

  fill(178, 34, 34);
  triangle(80, 180, 200, 90, 320, 180);

  fill(139, 69, 19);
  rect(180, 230, 40, 70);

  fill(255, 215, 0);
  noStroke();
  ellipse(212, 265, 6, 6);

  stroke(0);
  fill(255);
  rect(125, 210, 35, 35);
  line(142.5, 210, 142.5, 245);
  line(125, 227.5, 160, 227.5);

  fill(255);
  rect(240, 210, 35, 35);
  line(257.5, 210, 257.5, 245);
  line(240, 227.5, 275, 227.5);

  fill(255, 223, 0);
  noStroke();
  ellipse(340, 60, 50, 50);
}
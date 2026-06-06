//Circulos do fundo
let cX, cY, cR1, cR2; 

//A
let a1xP, a1yP, a1xC, a1yC;
let a2xP, a2yP, a2xC, a2yC;

//V
let v1xP, v1yP, v1xC, v1yC;
let v2xP, v2yP, v2xC, v2yC;

//Diagonal Esquerda
let d1xP, d1yP, d1xC, d1yC;

//Diagonal Direita
let d2xP, d2yP, d2xC, d2yC;

//A Esquerdo
let x1aE, y1aE, velocidadeA1;

//A Direito
let x2aD, y2aD, velocidadeA2;

//V Esquerdo
let x1vE, y1vE, velocidadeV1;

//V Direito
let x2vD, y2vD, velocidadeV2;

//Diagonal Esquerda
let x1d, y1d, velocidadeE1;

//Diagonal Direita
let x2d, y2d, velocidadeD1;

let btnVerdeX, btnVerdeY;
let btnRoxoX, btnRoxoY;
let btnRaio = 15;

function setup() {
  createCanvas(windowWidth, windowHeight);
  
  btnVerdeX = 20;
  btnVerdeY = height / 2;
  
  btnRoxoX = width -20;
  btnRoxoY = height / 2;

  //V
  v1xP = width / 2;
  v1yP = height / 1.14;
  v1xC = width / 4;
  v1yC = height /4.49;
  
  v2xP = width / 2;
  v2yP = height / 1.14;
  v2xC = width / 1.33;
  v2yC = height / 4.49;
  
  //Diagonal Esquerda
  d1xP = width / 4.54;
  d1yP = height / 1.33;
  d1xC = width / 1.33;
  d1yC = height / 4.54;
  
  //Diagonal Direita
  d2xP = width / 4;
  d2yP = height / 4.49;
  d2xC = width / 1.28;
  d2yC = height / 1.33;
  
  //Circulos
  cX = width / 2;
  cY = height / 2;
  cR1 = width / 1.14;
  cR2 = width / 1.33;
  
  //A
  a1xP = width / 2;
  a1yP = height /8;
  a1xC = width / 4.54;
  a1yC = height / 1.33;
  
  a2xP = width / 2;
  a2yP = height / 8;
  a2xC = width / 1.28;
  a2yC = height / 1.33;
  
  velocidadeA1 = 0.0;
  velocidadeA2 = 0.0;
  
  velocidadeV1 = 0.0;
  velocidadeV2 = 0.0;
  
  velocidadeE1 = 0.0;
  velocidadeD1 = 0.0;
}

function draw() {
  background(0);
  noFill();
  
  let sombra = drawingContext;
  sombra.shadowBlur = 80;
  sombra.shadowColor = color(0,255,0);
  stroke(255,255,255);
  strokeWeight(5);
  
  circle(cX, cY, cR1);
  circle(cX, cY, cR2);
  
  //A Direito
  x1aE = lerp(a1xP, a1xC, velocidadeA1);
  y1aE = lerp(a1yP, a1yC, velocidadeA1);
  
  line(a1xP, a1yP, x1aE, y1aE);
  if (velocidadeA1 < 1) {
      velocidadeA1 += 0.008;
  }
  
  //A Esquerdo
  x2aD = lerp(a2xP, a2xC, velocidadeA2);
  y2aD = lerp(a2yP, a2yC, velocidadeA2);
  
  line(a2xP, a2yP, x2aD, y2aD);
  if (velocidadeA2 < 1) {
      velocidadeA2 += 0.008;
  }
  
  //V Esquerdo
  x1vE = lerp(v1xP, v1xC, velocidadeV1);
  y1vE = lerp(v1yP, v1yC, velocidadeV1);
  
  line(v1xP, v1yP, x1vE, y1vE);
  if(velocidadeV1 < 1) {
    velocidadeV1 += 0.008;
  }
  
  //V Direito
  x2vD = lerp(v2xP, v2xC, velocidadeV2);
  y2vD = lerp(v2yP, v2yC, velocidadeV2);
  
  line(v2xP, v2yP, x2vD, y2vD);
  if(velocidadeV2 < 1) {
    velocidadeV2 +=0.008;
  }
  
  //Diagonal Esquerda
  x1d = lerp(d1xP, d1xC, velocidadeE1);
  y1d = lerp(d1yP, d1yC, velocidadeE1);
  
  line(d1xP, d1yP, x1d, y1d);
  if(velocidadeE1 < 1) {
    velocidadeE1+=0.008;
  }
  
  //Diagonal Direita
  x2d = lerp(d2xP, d2xC, velocidadeD1);
  y2d = lerp(d2yP, d2yC, velocidadeD1);
  
  line(d2xP,d2yP,x2d,y2d);
  if(velocidadeD1 < 1) {
    velocidadeD1+=0.008;
  }
  
  sombra.shadowBlur = 0; 
  strokeWeight(1);
  stroke(255, 50); 
  
  fill(0, 200, 100);
  circle(btnVerdeX, btnVerdeY, btnRaio * 2);
  
  fill(130, 50, 200);
  circle(btnRoxoX, btnRoxoY, btnRaio * 2);
}

function mousePressed() {
  let dVerde = dist(mouseX, mouseY, btnVerdeX, btnVerdeY);
  if (dVerde < btnRaio) {
   window.location.href("quadro4.html"); 
  }
  let dRoxo = dist(mouseX, mouseY, btnRoxoX, btnRoxoY);
  if (dRoxo < btnRaio) {
    window.location.href ("quadro5.html"); 
  }
}
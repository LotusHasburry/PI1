  let anguloGeral = 0;

  let triangulos = [];

  let proximoTriangulo = 0;

  let escala1, centroX, centroY;

  let divisorX = 5.19, divisorY = 1.24;

  let giraTodos = 0;

  let texto, tamanhoTexto, textoX, textoY;

  let transicao = 0, temporizador = 0;

  let primeiroAudio, segundoAudio, repetiu, zero;

  let arquivos, simulacao;

  let quadro2, quadro3;

  let sobreBotao = false;
function preload() {
  primeiroAudio = loadSound('primeiroAudio.mp3'); 
   segundoAudio = loadSound('segundoAudio.mp3');
   menu = loadImage('menu.png');
   tVirus = loadImage('t-virus.png')
   Jvolt = loadImage('V-Jolt.png')
}

function setup() {
    createCanvas(windowWidth, windowHeight);
    escala1 = 1;
    centroX = width/2;
    centroY = height/2;
    primeiroAudio.play();
    repetiu = false;    
    quadro2 = createA()
  }

  function draw() {
    background(0);

    for(let i = 0; i < triangulos.length; i++) {
      fill(triangulos[i].cor);

      desenhaTriangulo(triangulos[i].angulo + giraTodos);
    }

    if(proximoTriangulo < 8) {
      if(proximoTriangulo % 2 == 0){
        fill(255);           
          } else {
        fill(120, 2, 2);  
    }

      desenhaTriangulo(anguloGeral);

      anguloGeral += 0.08;
    }
    
    if(proximoTriangulo < 8 && anguloGeral >= proximoTriangulo * (PI / 4)) {
      let cor;
      
      if(proximoTriangulo % 2 == 0) {
        cor = color(255);
      } else {
        cor = color(120, 2, 2);
      }
      
      triangulos.push({angulo: proximoTriangulo * (PI / 4), cor: cor});

      proximoTriangulo++;
    }
    
    if(proximoTriangulo >= 8 && giraTodos < 65) {
      giraTodos += 0.09;  
      
      if(giraTodos > 20){
        proximoTriangulo+=1;
      } 
    }
    
    if(proximoTriangulo >= 9 && centroX > width / 5.19 && centroY < height / 1.24) {
      
      if(escala1 > 0.55) {
        escala1 -= 0.005;
      }
      
      centroX -= 1;
      centroY +=0;
    }
    
    if(proximoTriangulo >= 8) {
      tamanhoTexto = width / 4;
      textSize(tamanhoTexto / 2);
      textoX = centroX * 2;
      textoY = centroY;
      fill(255,255,255);
      textStyle(ITALIC);
      textFont("Times New Roman");
      texto = text("Umbrella", textoX, textoY);
    }

 temporizador+=0.009;
  if(temporizador >= 5) {
  fill(255, 255, 255, transicao);
   rect(0, 0, width, height);
   transicao+=1;
 }
    
 if(transicao >= 260 && repetiu == false) {
    repetiu = true;
    segundoAudio.play();    
  }   

//transição
if(transicao >= 260) {
    //menu principal
    image(menu, 0, 0, width, height);

    //descrição
    noStroke();
    textStyle(NORMAL);
    textSize(height * (15 / 864));
    fill("#535554");
    text("Terminal ID: 1143434217", 1200, 556);
    text("Usuário: julio.cesar", 1200, 586);
    text("Departamento: Projeto Integrador", 1200, 616);
    text("Supervisor: thiago.claro", 1200, 646);

    //linha de destaque
    stroke(255, 0, 0);
    line(1181, 536, 1181, 661);

    //T-Virus
    noStroke();
    stroke(0, 255, 255);
    text("T-Virus", width * (20 / 982), height * (120 / 864));
    image(tVirus, width * (0 / 982), height * (10 / 864), width * (100 / 982), height * (100 / 864));
  
    //V-Jolt
    noStroke();
    stroke(255, 0, 255);
    text("J-Volt", width * (24 / 982), height * (715 / 864));
    image(Jvolt, width * (-8 / 982), height * (600 / 864), width * (100 / 982), height * (100 / 864));


}

   console.log("Altura: "+windowWidth + " Largura: " + windowHeight);
 console.log("X: " + mouseX + " Y: " + mouseY);

}

function desenhaTriangulo(rotacao){

  let raio = width / 4 * escala1;

  let angulo1 = 3.9;
  let angulo3 = 4.6;

  let x2 = centroX;
  let y2 = centroY;

  let x1 = x2 + cos(angulo1 + rotacao) * raio;
  let y1 = y2 + sin(angulo1 + rotacao) * raio;

  let x3 = x2 + cos(angulo3 + rotacao) * raio;
  let y3 = y2 + sin(angulo3 + rotacao) * raio;

  triangle(x1, y1, x2, y2, x3, y3);
  
}

function mousePressed() {
  if (mouseX >= width * (18 / 982) && mouseX <= width * (95 / 982) && mouseY >= height * (33 / 864) && mouseY <= height * (85 / 864)) {
    window.location.href = "quadro2.html";
  } else if (mouseX >= width * (12 / 982) && mouseX <= width * (64 / 982) && mouseY >= height * (610 / 864) && mouseY <= height * (694 / 864)) {
    window.location.href = "quadro3.html";
  }
}

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
}
let estado = "inicio";
let producao = 0;
let sustentabilidade = 100;
let plantas = [];

function setup() {
  createCanvas(600, 400);
}

function draw() {
  if (estado === "inicio") {
    telaInicio();
  } else if (estado === "simulacao") {
    executarSimulacao();
  }
}

function telaInicio() {
  background(34, 139, 34); // Verde floresta
  fill(255);
  textAlign(CENTER);
  
  textSize(28);
  textStyle(BOLD);
  text("Agro Forte, Futuro Sustentável", width / 2, 80);
  
  textSize(16);
  textStyle(NORMAL);
  text("O equilíbrio é a chave para o progresso.", width / 2, 120);
  
  rectMode(CENTER);
  fill(255, 255, 255, 50);
  rect(width / 2, 220, 450, 120, 10);
  
  fill(255);
  text("INSTRUÇÕES:", width / 2, 190);
  textAlign(LEFT);
  text("1. A produção cresce automaticamente.\n2. Clique na tela para plantar árvores e preservar o ambiente.\n3. Não deixe a sustentabilidade chegar a 0!", width / 2 - 200, 220);
  
  textAlign(CENTER);
  fill(255, 204, 0);
  textSize(20);
  text("CLIQUE PARA COMEÇAR", width / 2, 360);
}

function executarSimulacao() {
  background(135, 206, 235); // Céu azul
  
  // Desenha o solo
  noStroke();
  fill(101, 67, 33);
  rect(width / 2, height - 50, width, 100);
  
  // Lógica de Produção e Impacto
  producao += 0.1;
  sustentabilidade -= 0.05; // A produção consome recursos
  
  // Desenha Plantas (Sustentabilidade)
  for (let p of plantas) {
    desenharArvore(p.x, p.y);
  }

  // Interface de Status
  desenharPainel();

  // Condição de Game Over
  if (sustentabilidade <= 0) {
    telaGameOver();
  }
}

function desenharArvore(x, y) {
  fill(139, 69, 19);
  rect(x, y, 10, 20);
  fill(34, 255, 34);
  circle(x, y - 10, 25);
}

function desenharPainel() {
  fill(0, 100);
  rect(width / 2, 30, width, 60);
  fill(255);
  textAlign(LEFT);
  textSize(14);
  text(`Produção: ${floor(producao)} ton`, 20, 35);
  
  // Barra de Sustentabilidade
  text("Sustentabilidade:", 200, 35);
  fill(200, 0, 0);
  rect(380, 30, 150, 15);
  fill(0, 255, 0);
  let barraVerde = map(sustentabilidade, 0, 100, 0, 150);
  rect(305 + barraVerde/2, 30, barraVerde, 15);
}

function mousePressed() {
  if (estado === "inicio") {
    estado = "simulacao";
  } else if (estado === "simulacao") {
    // Plantar árvore recupera sustentabilidade
    plantas.push({ x: mouseX, y: height - 60 });
    sustentabilidade = min(sustentabilidade + 5, 100);
  }
}

function telaGameOver() {
  background(0, 150);
  fill(255);
  textAlign(CENTER);
  textSize(32);
  text("FALTA DE EQUILÍBRIO!", width / 2, height / 2);
  textSize(16);
  text("A produção parou por esgotamento ambiental.", width / 2, height / 2 + 40);
  noLoop();
}
// Variáveis para os elementos de controle HTML
let aSliderElement, bSliderElement;
let aOutput, bOutput;

// Variáveis para os valores dos coeficientes (atualizados pelo HTML)
let a_value = 1;
let b_value = 0;

// --- Configurações do Plano Cartesiano ---
const CANVAS_WIDTH = 600;
const CANVAS_HEIGHT = 400;
const SCALE = 30; // Pixels por unidade
const X_MIN = -10;
const X_MAX = 10;
const Y_MIN = -10;
const Y_MAX = 10;

function setup() {
    // Cria a tela dentro do div 'canvas-container'
    const canvas = createCanvas(CANVAS_WIDTH, CANVAS_HEIGHT);
    canvas.parent('canvas-container'); 

    // Referencia os elementos HTML pelo ID
    aSliderElement = document.getElementById('aSlider');
    bSliderElement = document.getElementById('bSlider');
    aOutput = document.getElementById('aValueOutput');
    bOutput = document.getElementById('bValueOutput');
    
    // Configura os listeners de evento para atualizar os valores JS
    aSliderElement.addEventListener('input', updateA);
    bSliderElement.addEventListener('input', updateB);

    // Inicializa a exibição dos valores
    updateA();
    updateB();
}

function draw() {
    background(240); 

    push(); 
    // Move a origem para o centro (0,0) e inverte o eixo Y para coordenadas cartesianas
    translate(CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2); 
    scale(1, -1); 

    drawGridAndAxes(); 

    // 1. Desenhar a Função Afim Principal
    stroke(255, 0, 100); // Cor da reta (vermelho/magenta)
    strokeWeight(3); 
    noFill();

    beginShape();
    for (let x = X_MIN; x <= X_MAX; x += 0.1) {
        const y = a_value * x + b_value;
        // Desenha apenas o que cabe no canvas
        if (y * SCALE >= Y_MIN * SCALE && y * SCALE <= Y_MAX * SCALE) {
            vertex(x * SCALE, y * SCALE);
        }
    }
    endShape();
    
    pop(); // Restaura as transformações (para o texto)

    // 2. Exibir a função (em coordenadas normais da tela)
    showFunctionInfo();
}

// Funções de Callback para atualizar os valores globais e o texto de saída
function updateA() {
    a_value = parseFloat(aSliderElement.value);
    aOutput.textContent = a_value.toFixed(2);
}

function updateB() {
    b_value = parseFloat(bSliderElement.value);
    bOutput.textContent = b_value.toFixed(2);
}

// --- FUNÇÕES AUXILIARES DE DESENHO ---

function drawGridAndAxes() {
    // Desenha a Grade
    stroke(200); strokeWeight(1);
    for (let x = X_MIN; x <= X_MAX; x++) {
        line(x * SCALE, Y_MIN * SCALE, x * SCALE, Y_MAX * SCALE);
    }
    for (let y = Y_MIN; y <= Y_MAX; y++) {
        line(X_MIN * SCALE, y * SCALE, X_MAX * SCALE, y * SCALE);
    }

    // Desenha os Eixos X e Y
    stroke(0); strokeWeight(2);
    line(X_MIN * SCALE, 0, X_MAX * SCALE, 0); // Eixo X
    line(0, Y_MIN * SCALE, 0, Y_MAX * SCALE); // Eixo Y

    // Desenha Números nos Eixos
    fill(0); noStroke(); textAlign(CENTER, CENTER); textSize(10);
    scale(1, -1); // Volta o Y para a orientação normal do texto

    // Rótulos do Eixo X
    for (let x = X_MIN + 1; x < X_MAX; x++) {
        if (x % 2 == 0 && x != 0) text(x, x * SCALE, 10);
    }

    // Rótulos do Eixo Y
    for (let y = Y_MIN + 1; y < Y_MAX; y++) {
        if (y % 2 == 0 && y != 0) text(y, -10, y * SCALE);
    }
}

function showFunctionInfo() {
    fill(50); textSize(18); textAlign(LEFT, TOP);
    let functionText = `f(x) = ${a_value.toFixed(2)}x`;
    if (b_value >= 0) functionText += ` + ${b_value.toFixed(2)}`;
    else functionText += ` - ${abs(b_value).toFixed(2)}`;
    text(functionText, 10, 10);
}
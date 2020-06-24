let imagemCenario;
let imagemPersonagem;
let imagemInimigo;
let somDoJogo;
let somDoPulo;

let cenario;
let personagem;
let inimigo;

const spritePersonagem = { x: 4, y: 4 };
const spriteInimigo = { x: 4, y: 7 };

function preload() {
    imagemCenario = loadImage('assets/imagens/cenario/floresta.png');
    imagemPersonagem = loadImage('assets/imagens/personagem/correndo.png');
    imagemInimigo = loadImage('assets/imagens/inimigos/gotinha.png');
    somDoJogo = loadSound('assets/sons/trilha_jogo.mp3');
    somDoPulo = loadSound('assets/sons/somPulo.mp3');
}

function setup() {
    createCanvas(windowWidth, windowHeight);

    cenario = new Cenario(imagemCenario, 3);
    personagem = new Personagem(imagemPersonagem, spritePersonagem, 0, 135, 110, 135, 220, 270);
    inimigo = new Inimigo(imagemInimigo, spriteInimigo, width - 52, 52, 52, 52, 104, 104);

    frameRate(40);
    somDoJogo.loop();
}

function draw() {
    cenario.exibe();
    cenario.move();

    personagem.exibe();
    personagem.aplicaGravidade();

    inimigo.exibe();
    inimigo.move();

    if (personagem.estaColidindo(inimigo)) {
        noloop;
    }
}

function keyPressed() {
    if (key === 'ArrowUp') {
        personagem.pula();
        somDoPulo.play();
    }
}
let imagemCenario;
let imagemPersonagem;
let imagemInimigo;
let imagemInimigoVoador;
let imagemInimigoGrande;
let imagemGameOver;
let somDoJogo;
let somDoPulo;

let cenario;
let pontuacao;
let personagem;

const inimigos = [];

const spritePersonagem = { cols: 4, qtd: 16 };
const spriteInimigo = { cols: 4, qtd: 16 };
const spriteInimigoVoador = { cols: 3, qtd: 16 };
const spriteInimigoGrande = { cols: 5, qtd: 28 };

function preload() {
    imagemCenario = loadImage('assets/imagens/cenario/floresta.png');
    imagemPersonagem = loadImage('assets/imagens/personagem/correndo.png');
    imagemInimigo = loadImage('assets/imagens/inimigos/gotinha.png');
    imagemInimigoVoador = loadImage('assets/imagens/inimigos/gotinha-voadora.png');
    imagemInimigoGrande = loadImage('assets/imagens/inimigos/troll.png');
    imagemGameOver = loadImage('assets/imagens/assets/game-over.png');
    somDoJogo = loadSound('assets/sons/trilha_jogo.mp3');
    somDoPulo = loadSound('assets/sons/somPulo.mp3');
}

function setup() {
    createCanvas(windowWidth, windowHeight);

    cenario = new Cenario(imagemCenario, 3);
    pontuacao = new Pontuacao();

    personagem = new Personagem(imagemPersonagem, spritePersonagem, 0, 20, 110, 135, 220, 270);

    inimigos.push(new Inimigo(imagemInimigo, spriteInimigo, width - 52, 20, 52, 52, 104, 104));
    inimigos.push(new Inimigo(imagemInimigoVoador, spriteInimigoVoador, width - 52, 150, 100, 75, 200, 150));
    inimigos.push(new Inimigo(imagemInimigoGrande, spriteInimigoGrande, width, 0, 200, 200, 400, 400));

    frameRate(40);
    // somDoJogo.loop();
}

function draw() {
    cenario.exibe();
    cenario.move();

    pontuacao.exibe();
    pontuacao.adicionarPonto();

    personagem.exibe();
    personagem.aplicaGravidade();

    inimigos.forEach(inimigo => {
        inimigo.exibe();
        inimigo.move();

        if (personagem.estaColidindo(inimigo)) {
            noLoop();
            image(imagemGameOver, width / 2 - 200, height / 3);
        }
    })
}

function keyPressed() {
    if (key === 'ArrowUp') {
        personagem.pula();
        somDoPulo.play();
    }
}
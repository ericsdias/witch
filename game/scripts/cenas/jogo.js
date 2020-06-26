class Jogo {
    constructor() {
        this.inimigoAtual = 0;
    }

    setup() {
        pontuacao = new Pontuacao();
        cenario = new Cenario(imagemCenario, 3);
        personagem = new Personagem(imagemPersonagem, spritePersonagem, 0, 20, 110, 135, 220, 270);

        inimigos.push(new Inimigo(imagemInimigo, spriteInimigo, width - 52, 20, 52, 52, 104, 104, 10, 100));
        inimigos.push(new Inimigo(imagemInimigoVoador, spriteInimigoVoador, width - 52, 150, 100, 75, 200, 150, 10, 100));
        inimigos.push(new Inimigo(imagemInimigoGrande, spriteInimigoGrande, width, 0, 200, 200, 400, 400, 10, 100));
    
        somDoJogo.loop();
    }

    keyPressed(key) {
        if (key === 'ArrowUp') {
            personagem.pula(somDoPulo);
        }
    }

    draw() {
        cenario.exibe();
        cenario.move();

        pontuacao.exibe();
        pontuacao.adicionarPonto();

        personagem.exibe();
        personagem.aplicaGravidade();

        const inimigo = inimigos[this.inimigoAtual];
        const inimigoInvisivel = inimigo.dx < -inimigo.dWidth;

        inimigo.exibe();
        inimigo.move();

        if (inimigoInvisivel) {
            this.inimigoAtual++;
            if (this.inimigoAtual > 2) {
                this.inimigoAtual = 0;
            }
            inimigo.velocidade = parseInt(random(10, 20))
        }

        if (personagem.estaColidindo(inimigo)) {
            somDoJogo.stop();
            noLoop();
            image(imagemGameOver, width / 2 - 200, height / 3);
        }

    }
}
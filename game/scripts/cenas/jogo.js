class Jogo {
    constructor() {
        this.indice = 0;
        this.mapa = config.mapa;
    }

    setup() {
        pontuacao = new Pontuacao();
        cenario = new Cenario(imagemCenario, 3);
        vida = new Vida(config.configuracoes.vidaMaxima, config.configuracoes.vidaInicial);
        personagem = new Personagem(imagemPersonagem, spritePersonagem, 0, 20, 110, 135, 220, 270);

        inimigos.push(new Inimigo(imagemInimigo, spriteInimigo, width - 52, 20, 52, 52, 104, 104));
        inimigos.push(new Inimigo(imagemInimigoVoador, spriteInimigoVoador, width - 52, 150, 100, 75, 200, 150));
        inimigos.push(new Inimigo(imagemInimigoGrande, spriteInimigoGrande, width, 0, 200, 200, 400, 400));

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

        vida.draw();

        pontuacao.exibe();
        pontuacao.adicionarPonto();

        personagem.exibe();
        personagem.aplicaGravidade();

        const linhaAtual = this.mapa[this.indice];
        const inimigo = inimigos[linhaAtual.inimigo];
        const inimigoInvisivel = inimigo.dx < -inimigo.dWidth;

        inimigo.velocidade = linhaAtual.velocidade;

        inimigo.exibe();
        inimigo.move();

        if (inimigoInvisivel) {
            this.indice++;

            inimigo.aparece();

            if (this.indice > this.mapa.length - 1) {
                this.indice = 0;
            }
        }

        if (personagem.estaColidindo(inimigo)) {
            vida.perdeVida();
            personagem.tornaInvencivel();

            if (vida.vidas === 0) {
                somDoJogo.stop();
                noLoop();
                image(imagemGameOver, width / 2 - 200, height / 3);
            }
        }

    }
}
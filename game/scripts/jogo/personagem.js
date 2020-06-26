class Personagem extends Animacao {

    constructor(imagem, sprite, dx, variacaoY, dWidth, dHeight, sWidth, sHeight) {
        super(imagem, sprite, dx, variacaoY, dWidth, dHeight, sWidth, sHeight);

        this.yInicial = this.dy;

        this.velocidadeDoPulo = 0;
        this.gravidade = 3;
        this.pulos = 0;
        this.invencivel = false;
    }

    pula(somDoPulo) {
        if (this.pulos < 2) {
            somDoPulo.play();
            this.velocidadeDoPulo = -30;
            this.pulos++;
        }
    }

    aplicaGravidade() {
        this.dy += this.velocidadeDoPulo;
        this.velocidadeDoPulo += this.gravidade;

        if (this.dy > this.yInicial) {
            this.dy = this.yInicial;
            this.pulos = 0;
        }
    }

    tornaInvencivel() {
        this.invencivel = true;

        setTimeout(() => {
            this.invencivel = false;
        }, 1000)
    }

    estaColidindo(inimigo) {

        if (this.invencivel)
            return false;

        const precisao = .7;
        // noFill()
        // rect(
        //     this.dx + 0.2 * this.dWidth,
        //     this.dy + 0.2 * this.dHeight,
        //     this.dWidth * precisao,
        //     this.dHeight * precisao
        // )
        // rect(
        //     inimigo.dx + 0.2 * inimigo.dWidth,
        //     inimigo.dy + 0.2 * inimigo.dHeight,
        //     inimigo.dWidth * precisao,
        //     inimigo.dHeight * precisao
        // )
        return collideRectRect(
            this.dx + 0.2 * this.dWidth,
            this.dy + 0.2 * this.dHeight,
            this.dWidth * precisao,
            this.dHeight * precisao,
            inimigo.dx + 0.2 * inimigo.dWidth,
            inimigo.dy + 0.2 * inimigo.dHeight,
            inimigo.dWidth * precisao,
            inimigo.dHeight * precisao
        )
    }
}
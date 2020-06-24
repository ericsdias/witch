class Personagem extends Animacao {

    constructor(imagem, sprite, dx, dy, dWidth, dHeight, sWidth, sHeight) {
        super(imagem, sprite, dx, dy, dWidth, dHeight, sWidth, sHeight);

        this.yInicial = height - dHeight;
        this.dy = this.yInicial;

        this.velocidadeDoPulo = 0;
        this.gravidade = 3;
    }

    pula() {
        this.velocidadeDoPulo = -30
    }

    aplicaGravidade() {
        this.dy += this.velocidadeDoPulo;
        this.velocidadeDoPulo += this.gravidade;

        if (this.dy > this.yInicial) {
            this.dy = this.yInicial;
        }
    }

    estaColidindo(inimigo) {
        const precisao = .7;
        return collideRectRect(
            this.dx, this.dy, this.dWidth * precisao, this.dHeight * precisao,
            inimigo.dx, inimigo.dy, inimigo.dWidth * precisao, inimigo.dHeight * precisao
        )
    }
}
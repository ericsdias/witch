class Inimigo extends Animacao {

    constructor(imagem, sprite, dx, variacaoY, dWidth, dHeight, sWidth, sHeight, velocidade, delay) {
        super(imagem, sprite, dx, variacaoY, dWidth, dHeight, sWidth, sHeight);

        this.dx = dx + delay;
        this.velocidade = velocidade;
        this.delay = delay;
    }

    move() {
        this.dx -= this.velocidade;

        if (this.dx < -this.dWidth - this.delay)
            this.dx = width;
    }
}
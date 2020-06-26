class Inimigo extends Animacao {

    constructor(imagem, sprite, dx, variacaoY, dWidth, dHeight, sWidth, sHeight) {
        super(imagem, sprite, dx, variacaoY, dWidth, dHeight, sWidth, sHeight);

        this.dx = dx;
        this.velocidade = 0;
    }

    move() {
        this.dx -= this.velocidade;
    }

    aparece() {
        this.dx = width;
    }
}
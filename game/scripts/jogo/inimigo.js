class Inimigo extends Animacao {
    
    constructor(imagem, sprite, dx, variacaoY, dWidth, dHeight, sWidth, sHeight) {
        super(imagem, sprite, dx, variacaoY, dWidth, dHeight, sWidth, sHeight);
    }

    move() {
        this.dx -= 5;

        if (this.dx < -this.dWidth)
            this.dx = width
    }
}
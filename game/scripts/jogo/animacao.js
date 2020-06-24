class Animacao {
    
    constructor(imagem, sprite, dx, dy, dWidth, dHeight, sWidth, sHeight) {
        this.imagem = imagem;
        this.sprite = sprite;
        this.dx = dx;
        this.dy = height - dy;
        this.dWidth = dWidth;
        this.dHeight = dHeight;
        this.sWidth = sWidth;
        this.sHeight = sHeight;

        this.posicao = 0;
    }

    exibe() {

        let sx = (this.posicao % this.sprite.x) * this.sWidth;
        let sy = (parseInt(this.posicao / this.sprite.x) * this.sHeight);

        image(this.imagem, this.dx, this.dy, this.dWidth, this.dHeight, sx, sy, this.sWidth, this.sHeight)

        this.anima()
    }

    anima() {
        this.posicao++

        if (this.posicao > (this.sprite.x * this.sprite.y - 1))
            this.posicao = 0
    }
}
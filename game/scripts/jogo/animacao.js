class Animacao {
    
    constructor(imagem, sprite, dx, variacaoY, dWidth, dHeight, sWidth, sHeight) {
        this.imagem = imagem;
        this.sprite = sprite;
        this.dx = dx;
        this.dy = height - dHeight - variacaoY;
        this.dWidth = dWidth;
        this.dHeight = dHeight;
        this.sWidth = sWidth;
        this.sHeight = sHeight;

        this.posicao = 0;
    }

    exibe() {

        let sx = (this.posicao % this.sprite.cols) * this.sWidth;
        let sy = (parseInt(this.posicao / this.sprite.cols) * this.sHeight);

        image(this.imagem, this.dx, this.dy, this.dWidth, this.dHeight, sx, sy, this.sWidth, this.sHeight)

        this.anima()
    }

    anima() {
        this.posicao++

        if (this.posicao > (this.sprite.qtd - 1))
            this.posicao = 0
    }
}
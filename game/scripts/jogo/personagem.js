class Personagem {
    constructor(imagem) {
        this.imagem = imagem
        this.posicao = 0;
    }

    exibe() {
        image(this.imagem, 0, height - 135, 110, 135,
            (this.posicao % 4 * 220),
            (parseInt(this.posicao / 4) * 270),
            220, 270)
        this.anima()
    }

    anima() {
        this.posicao++

        if (this.posicao > 15)
            this.posicao = 0
    }
}
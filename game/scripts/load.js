function preload() {
    imagemCenario = loadImage('assets/imagens/cenario/floresta.png');
    imagemTelaInicial = loadImage('assets/imagens/assets/telaInicial.png');
    imagemPersonagem = loadImage('assets/imagens/personagem/correndo.png');
    imagemInimigo = loadImage('assets/imagens/inimigos/gotinha.png');
    imagemInimigoVoador = loadImage('assets/imagens/inimigos/gotinha-voadora.png');
    imagemInimigoGrande = loadImage('assets/imagens/inimigos/troll.png');
    imagemGameOver = loadImage('assets/imagens/assets/game-over.png');
    imagemVida = loadImage('assets/imagens/assets/coracao.png');
    
    fonteTelaInicial = loadFont('assets/imagens/assets/fonteTelaInicial.otf');

    somDoJogo = loadSound('assets/sons/trilha_jogo.mp3');
    somDoPulo = loadSound('assets/sons/somPulo.mp3');

    config = loadJSON('config/config.json')
}
window.alert("oi eu sou barbosa")
window.confirm("você gosta de sorvente?")
var comida= window.prompt("qual é sua comida favorita?")
window.alert('Sua comida favorita é ' + comida + ' e minha comida favorita é pizza')
var n1=Number.parseInt(window.prompt('digite um número'))
var n2=Number.parseInt(window.prompt('digite outro número'))
var n3=Number.parseInt(window.prompt('digite mais um número'))
var soma=n1 * n2 - n3
window.alert('A mutiplicação do ' + n1 + ' com o ' + n2 + ' menos o ' + n3 + ' é: ' + soma)
window.alert('clique no botão do cachorro para imagem do gato mudar para cachorro e clique no botão do gato para imagem do cachorro mudar para gato')
window.alert('clique no botão de cima para o gato subir e clique no botão de baixo para o gato descer')
function gato(){
    document.getElementById('gato').src = "img/cachorro.png";
    let gato = document.getElementById('gato');

}
function TITAN(){
    document.getElementById('gato').src = "img/TITA.png";
    let TITAN = document.getElementById('gato');
}
function cachorro(){
    document.getElementById('gato') .src = "img/gato.png"
    let cachorro = document.getElementById('gato');
}
function pato(){
    document.getElementById('gato').src = "img/pato.png";
    let pato = document.getElementById('gato');
}
function subir(){
    let gato = document.getElementById('gato');
    let posicaoAtual = parseInt(gato.style.top) || 100;
    gato.style.top = (posicaoAtual - 50) + "px";
}
function baixo(){
    let gato = document.getElementById('gato');
    let posicaoAtual = parseInt(gato.style.top) || 100;
    gato.style.top = (posicaoAtual + 50) + "px"

}
function moverEsquerda() {
    let gato = document.getElementById('gato');
    let posicaoAtual = parseInt(gato.style.left) || 0;
    let novaPosicao = posicaoAtual - 50; // Move 10 pixels to the left
    gato.style.left = novaPosicao + "px";
}
function moverDireita() {
    let gato = document.getElementById('gato');
    let posicaoAtual = parseInt(gato.style.left) || 0;
    let novaPosicao = posicaoAtual + 50; // Move 10 pixels to the right
    gato.style.left = novaPosicao + "px";
}

function atirar() {
    let gato = document.getElementById('gato');
    
    // Pega a posição e altura/largura exatas do personagem
    let posX = parseInt(gato.style.left) || 300;
    let posY = parseInt(gato.style.top) || 100;

    // Cria o elemento da bolinha
    let bola = document.createElement('div');
    bola.className = 'bolinha';

    // Posiciona a bolinha no meio do personagem
    bola.style.left = (posX + 200) + 'px'; // Sai da frente da imagem
    bola.style.top = (posY + 100) + 'px';  // Centraliza na altura

    document.body.appendChild(bola);

    // Anima a bolinha para a direita após um pequeno intervalo
    setTimeout(() => {
        bola.style.left = (window.innerWidth + 100) + 'px'; // Atira até sair da tela
    }, 20);

    // Remove o elemento da tela depois de completar o tiro para não travar a página
    setTimeout(() => {
        bola.remove();
    }, 600);
}
document.addEventListener('keydown', function(event) {
    if (event.key === "ArrowUp" || event.key === "w" || event.key === "W") {
        subir();
    } else if (event.key === "ArrowDown" || event.key === "s" || event.key === "S") {
        baixo();
    } else if (event.key === "ArrowLeft" || event.key === "a" || event.key === "A") {
        moverEsquerda();
    } else if (event.key === "ArrowRight" || event.key === "d" || event.key === "D") {
        moverDireita();
    }
      else if (event.key === " " || event.code === "Space") { // Atalho para Atirar
        atirar();
   }


    if (event.key === "z" || event.key === "Z") {
        cachorro(); // Muda a imagem para gato ao pressionar Z
    } else if (event.key === "x" || event.key === "X") {
        gato();     // Opcional: troca para cachorro ao pressionar X
    } else if (event.key === "c" || event.key === "C") {
        pato();     // Opcional: troca para pato ao pressionar C
    } else if (event.key === "v" || event.key === "V") {
        TITAN();     // Opcional: troca para TITA ao pressionar V
    }
    
   
});
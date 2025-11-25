/* criar variavel */
//let titulo = document.querySelector('h1');
//titulo.innerHTML = 'Jogo do número secreto';

//let paragrafo = document.querySelector('p');
//paragrafo.innerHTML = 'Escolha um número entre 1 e 10';

/recriando as funcoes com parametros/ 

//criar uma variavel para receber o valor do numero aleatorio
//usar a funcao do gerarNumeroAleatorio
let listaDeNumerosSorteados = []; /*criar uma lista vazia para ler os numeros secrotos que ja foram sorteados*/
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;


//funcao que executa com parametros, mas nao me tras informacao 
function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    
    if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}

function exibirMensagemInicial() {
    exibirTextoNaTela('h1','Jogo do Número secreto');
    exibirTextoNaTela('p','Escolha um número entre 1 e 10');
}

exibirMensagemInicial();


// funcao que nao tem parametro e nao tem retorno    
    function verificarChute(){
    let chute = document.querySelector('input').value;
    console.log(chute == numeroSecreto);
    console.log(numeroSecreto);



    if (chute == numeroSecreto ){
    exibirTextoNaTela('h1', 'Acertou!');
    let palavraTentativa = tentativas > 1 ? `tentativas`: `tentativa`;/* criando campo para palavra tentativas caso acertemos o numero secreto com uma ou mais tetativas f*/
    let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}`;
    exibirTextoNaTela('p',mensagemTentativas); /* trocando a msg de texto por uma váriavel para exibir seu resultado*/
    document.getElementById('reiniciar').removeAttribute('disabled'); /* remover o atributo apos acertar o valor da tentetiva*/
}

     else {
        if (chute > numeroSecreto){
            exibirTextoNaTela ('p','O número secreto é menor');
        } else {
            exibirTextoNaTela('p','O número secreto é maior');
        }
        tentativas++;
        limparCampo();
     }
}

//criando uma funcao para gerar numero aleatorio e que mne retorna um valor
function gerarNumeroAleatorio() {
    /*return parseInt(Math.random() * 10 + 1);*/
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

    if (quantidadeDeElementosNaLista == 3) {
        listaDeNumerosSorteados = [];
    }

    if (listaDeNumerosSorteados.includes(numeroEscolhido)){
            return gerarNumeroAleatorio(); /* ira gera um novo numero caso um numero ja tenha na nossa lista*/     
    } else {
            listaDeNumerosSorteados.push(numeroEscolhido)/* usando o push para adicionar o numero escolhido na lista, sem esse metodoa lista sempre estará vazia*/
            console.log(listaDeNumerosSorteados)
            return numeroEscolhido; /* retorna o numero escolhido caso o mesmo nao esteja na lista*/
    }
}


function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}


function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
}
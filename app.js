let listaDeNumerosSorteados = []; 
let limiteSecreto =10;
let numeroSecreto = gerarNumeroSecreto();
let tentativas = 1;

// Função para atualizar texto sem afetar a imagem
function exibirTextoNaTela(tag, texto) {
  // Só mexe no h1 ou p, não no container inteiro
  let campo = document.querySelector(tag);
  campo.innerHTML = texto;
  responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}

function exibirMensagemInicial() {
  exibirTextoNaTela('h1', 'Jogo do número secreto');
  exibirTextoNaTela('p', 'Escolha um número de 1 a 10');
}

exibirMensagemInicial();

function verificarChute() {
  let chute = Number(document.querySelector('input').value); // garante número
  if (chute == numeroSecreto) {
    let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
    exibirTextoNaTela('p', `boa, conseguiu em ${tentativas} ${palavraTentativa}`);
    document.getElementById('reiniciar').removeAttribute('disabled');
  } else {
    if (chute > numeroSecreto) {
      exibirTextoNaTela('p', "É menor, miserável.");
    } else {
      exibirTextoNaTela('p', "É maior, miserável.");
    }
    limparCampo();
    tentativas++;
  }
}

function limparCampo() {
  let chute = document.querySelector('input');
  chute.value = '';
}

function gerarNumeroSecreto() {
  let numeroEscolhido = parseInt(Math.random() * limiteSecreto + 1);
  let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

  if (quantidadeDeElementosNaLista === limiteSecreto) {
    listaDeNumerosSorteados = [];
  }

  if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
    return gerarNumeroSecreto();
  } else {
    listaDeNumerosSorteados.push(numeroEscolhido);
    console.log(listaDeNumerosSorteados);
    return numeroEscolhido;
  }
}

function reiniciarJogo() {
  numeroSecreto = gerarNumeroSecreto();
  limparCampo();
  tentativas = 1;
  exibirMensagemInicial();
  document.getElementById('reiniciar').setAttribute('disabled', true);
}

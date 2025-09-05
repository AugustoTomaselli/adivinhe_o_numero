let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let tentativas = 0;

const campoPalpite = document.querySelector('.campoPalpite');
const enviarPalpite = document.querySelector('.enviarPalpite');
const mensagem = document.querySelector('.mensagem');
const palpitesAnteriores = document.querySelector('.palpites');

function verificarPalpite() {
    let palpite = Number(campoPalpite.value);
    
    // Verifica se o palpite está vazio ou fora do intervalo
    if (palpite === '' || isNaN(palpite) || palpite < 1 || palpite > 100) {
        mensagem.textContent = 'Por favor, digite um número válido entre 1 e 100.';
        mensagem.classList.remove('vitoria'); // Remove a classe de vitória caso tenha sido adicionada
        return;
    }

    tentativas++;
    palpitesAnteriores.textContent += ` ${palpite}`;

    if (palpite === numeroSecreto) {
        mensagem.textContent = `Parabéns! Você acertou em ${tentativas} tentativas.`;
        mensagem.classList.add('vitoria');
        fimDeJogo();
    } else if (palpite > numeroSecreto) {
        mensagem.textContent = 'O número é menor.';
        mensagem.classList.remove('vitoria');
    } else {
        mensagem.textContent = 'O número é maior.';
        mensagem.classList.remove('vitoria');
    }
}

enviarPalpite.addEventListener('click', verificarPalpite);

function fimDeJogo() {
    campoPalpite.disabled = true;
    enviarPalpite.disabled = true;

    // Adiciona o botão de reiniciar o jogo
    const btnReiniciar = document.createElement('button');
    btnReiniciar.textContent = 'Reiniciar Jogo';
    btnReiniciar.className = 'enviarPalpite'; // Reutiliza a classe de estilo
    document.querySelector('.input-area').appendChild(btnReiniciar);
    btnReiniciar.addEventListener('click', reiniciarJogo);
}

function reiniciarJogo() {
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    tentativas = 0;
    
    campoPalpite.disabled = false;
    enviarPalpite.disabled = false;
    campoPalpite.value = '';
    
    mensagem.textContent = '';
    palpitesAnteriores.textContent = '';

    const btnReiniciar = document.querySelector('.input-area .enviarPalpite:last-of-type');
    btnReiniciar.remove();
}
// Aguarda o carregamento do DOM antes de executar as funções
document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================
       1. VALIDAÇÃO E ENVIO DO FORMULÁRIO
       ========================================================== */

    const form = document.getElementById('registration-form');
    const formMessage = document.getElementById('form-message');

    form.addEventListener('submit', (event) => {
        // Previne o comportamento padrão de atualizar a página ao enviar o formulário
        event.preventDefault();

        // Captura e limpa os valores dos campos
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const experience = document.getElementById('experience').value;

        // Regra de Validação 1: Verificar campos vazios
        if (name === '' || email === '' || experience === '') {
            showMessage('Por favor, preencha todos os campos do formulário.', 'error');
            return;
        }

        // Regra de Validação 2: Verificar se o e-mail possui o caractere '@'
        if (!email.includes('@')) {
            showMessage('Por favor, insira um endereço de e-mail válido.', 'error');
            return;
        }

        // Se passar nas validações: simula sucesso e limpa o formulário
        showMessage(`Obrigado, ${name}! Sua inscrição foi realizada com sucesso.`, 'success');
        form.reset();
    });

    /**
     * Função auxiliar para exibir mensagens dinâmicas de feedback ao usuário
     * @param {string} text - Mensagem a ser exibida
     * @param {string} type - Tipo da mensagem ('success' ou 'error')
     */
    function showMessage(text, type) {
        formMessage.textContent = text;
        formMessage.className = type === 'success' ? 'success-message' : 'error-message';
        formMessage.classList.remove('hidden');
    }

/* ==========================================================================
2. CONTADOR REGRESSIVO PARA O EVENTO
========================================================================== */

// Define a data limite do evento (25 de Outubro de 2026)
const eventDate = new Date('2026-10-25T09:00:00').getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const difference = eventDate - now;

    if (difference > 0) {
        // Cálculos matemáticos de conversão para dias, horas, minutos e segundos
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        // Atualiza o HTML com os valores formatados com 2 dígitos
        document.getElementById('days').textContent = days < 10 ? '0' + days : days;
        document.getElementById('hours').textContent = hours < 10 ? '0' + hours : hours;
        document.getElementById('minutes').textContent = minutes < 10 ? '0' + minutes : minutes;
        document.getElementById('seconds').textContent = seconds < 10 ? '0' + seconds : seconds;
    } else {
        // Caso a data já tenha passado
        document.getElementById('countdown').innerHTML = "<p>O evento já começou!</p>";
    }
}

// Executa a função imediatamente ao carregar e atualiza a cada 1 segundo (1000 ms)
updateCountdown();
setInterval(updateCountdown, 1000);


});
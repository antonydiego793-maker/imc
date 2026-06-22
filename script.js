document.getElementById('contactForm').addEventListener('submit', function(event) {
    // Impede o comportamento padrão de recarregar a página
    event.preventDefault();

    // Captura os valores digitados (útil caso queira integrar com uma API no futuro)
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Simulação de envio com sucesso
    alert(`Obrigado pelo contato, ${name}! Recebemos sua mensagem e responderemos em breve.`);

    // Limpa o formulário após o envio
    this.reset();
});
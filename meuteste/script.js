const marker = document.querySelector('.indicator');
const items = document.querySelectorAll('.navbar ul li a');

function moveIndicator(element) {
    // Garante que estamos pegando a tag <a> correta, mesmo que o mouse toque na borda
    if (!element.classList.contains('navbar')) {
        const targetLink = element.closest('a'); 
        if (targetLink) {
            const parentLi = targetLink.parentElement;

            // Aplica a posição e tamanho vertical
            marker.style.top = parentLi.offsetTop + 'px';
            marker.style.height = parentLi.offsetHeight + 'px';
            marker.style.opacity = '1';
        }
    }
}

// Adiciona o evento usando o 'currentTarget' para evitar bugs de alinhamento
items.forEach(link => {
    link.addEventListener('mouseenter', (e) => {
        moveIndicator(e.currentTarget); // Trocar 'target' por 'currentTarget' resolve o bug do link
    });
});

// Faz o indicador sumir quando o mouse sair completamente da navbar
document.querySelector('.navbar ul').addEventListener('mouseleave', () => {
    marker.style.opacity = '0';
});
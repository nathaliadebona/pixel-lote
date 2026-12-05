const deslizante = document.getElementById('qualidade');
const porcentagem = document.getElementById('porcentagem');

deslizante.addEventListener('input', () => {
    porcentagem.textContent = deslizante.value;
});
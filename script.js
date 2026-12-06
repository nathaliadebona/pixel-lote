const deslizante = document.getElementById('qualidade');
const porcentagem = document.getElementById('porcentagem');
const campoArquivo = document.getElementById('arquivo');
const contador = document.getElementById('contador');

deslizante.addEventListener('input', () => {
    porcentagem.textContent = deslizante.value;
});

campoArquivo.addEventListener('change', () => {
    const galeria = document.getElementById('miniaturas');

    for (const arquivo of campoArquivo.files) {
        const imagem = document.createElement('img');
        imagem.src = URL.createObjectURL(arquivo);
        imagem.alt = arquivo.name;

        galeria.appendChild(imagem);
    }

    const quantidade = galeria.children.length;
    const palavra = quantidade === 1 ? 'imagem' : 'imagens';
    contador.textContent = `${quantidade} ${palavra}`;
});
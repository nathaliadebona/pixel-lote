const deslizante = document.getElementById('qualidade');
const porcentagem = document.getElementById('porcentagem');
const campoArquivo = document.getElementById('arquivo');
const contador = document.getElementById('contador');
const campoLargura = document.getElementById('largura');
const processarBtn = document.getElementById('processar-btn');
const marcaDagua = document.getElementById('marca');

const zonaSoltar = document.querySelector('.zona-soltar');

const arquivosEscolhidos = [];
let concluidas = 0;

function mostrarImagens(arquivos) {
    const galeria = document.getElementById('miniaturas');

    for (const arquivo of arquivos) {
        if (!arquivo.type.startsWith('image')) {
            continue;
        }

        arquivosEscolhidos.push(arquivo);

        const imagem = document.createElement('img');
        imagem.src = URL.createObjectURL(arquivo);
        imagem.alt = arquivo.name;

        galeria.appendChild(imagem);
    }

    const quantidade = galeria.children.length;
    const palavra = quantidade === 1 ? 'imagem' : 'imagens';
    contador.textContent = `${quantidade} ${palavra}`;
}

function desenharFoto(foto) {
    const novaLargura = Number(campoLargura.value);
    const novaAltura = Math.round(foto.height * novaLargura / foto.width);
    
    tela.width = novaLargura;
    tela.height = novaAltura;

    pincel.drawImage(foto, 0, 0, novaLargura, novaAltura);

    if (marcaDagua.value.trim()) {
        pincel.font = '24px sans-serif';
        pincel.fillStyle = 'white';
        pincel.fillText(marcaDagua.value, 20, novaAltura - 20);
    }
}

function processarFoto(arquivo) {
    const foto = new Image();

    foto.onload = () => {
        desenharFoto(foto);

        const qualidade = Number(deslizante.value) / 100;

        const resultado = tela.toDataURL('image/jpeg', qualidade);

        const posicaoPonto = arquivo.name.lastIndexOf('.');
        const nomeSemExtensao = arquivo.name.slice(0, posicaoPonto);

        const downloadLink = document.createElement('a');
        downloadLink.href = resultado;
        downloadLink.download = `${nomeSemExtensao}-pixel-lote.jpg`;
        downloadLink.click();

        concluidas++;

        if (concluidas === arquivosEscolhidos.length) {
            processarBtn.textContent = 'Processar todas';
        
            processarBtn.disabled = false;
        }

    };

    foto.src = URL.createObjectURL(arquivo);
}

deslizante.addEventListener('input', () => {
    porcentagem.textContent = deslizante.value;
});

campoArquivo.addEventListener('change', () => {
    mostrarImagens(campoArquivo.files);
});

zonaSoltar.addEventListener('dragover', (evento) => {
    evento.preventDefault();
});

zonaSoltar.addEventListener('drop', (evento) => {
    evento.preventDefault();
    mostrarImagens(evento.dataTransfer.files);
});

processarBtn.addEventListener('click', () => {
    if (arquivosEscolhidos.length === 0) {
        alert('Selecione ao menos uma imagem');
        return;
    }

    processarBtn.textContent = 'Processando...';

    concluidas = 0;

    processarBtn.disabled = true;

    for (const arquivo of arquivosEscolhidos) {
        processarFoto(arquivo);
    }
});

const tela = document.createElement('canvas');
const pincel = tela.getContext('2d');
const deslizante = document.getElementById('qualidade');
const porcentagem = document.getElementById('porcentagem');
const campoArquivo = document.getElementById('arquivo');
const contador = document.getElementById('contador');
const campoLargura = document.getElementById('largura');
const processarBtn = document.getElementById('processar-btn');
const marcaDagua = document.getElementById('marca');
const galeria = document.getElementById('miniaturas');
const limparBtn = document.getElementById('limpar-btn');
const resumo = document.getElementById('resumo');
const valorAntes = document.getElementById('valor-antes');
const valorDepois = document.getElementById('valor-depois');
const valorEconomia = document.getElementById('valor-economia');
const rotuloEconomia = document.getElementById('rotulo-economia');
const posicaoHorizontal = document.getElementById('posicao-horizontal');
const posicaoVertical = document.getElementById('posicao-vertical');
const corMarca = document.getElementById('cor-marca');
const opacidadeMarca = document.getElementById('opacidade-marca');
const opacidadePorcentagem = document.getElementById('opacidade-porcentagem');
const areaPrevia = document.getElementById('area-previa');
const canvasPrevia = document.getElementById('previa');
const formatoSaida = document.getElementById('formato-saida');
const restaurarBtn = document.getElementById('restaurar-btn');
const tamanhoMarca = document.getElementById('tamanho-marca');
const tamanhoPx = document.getElementById('tamanho-px');
const downloadOpcoes = document.getElementById('download-opcoes');
const logoMarca = document.getElementById('logo-marca');
const tamanhoLogo = document.getElementById('tamanho-logo');
const tamanhoPorcentagem = document.getElementById('tamanho-porcentagem');
const removerLogoBtn = document.getElementById('remover-logo-btn');
const zonaSoltar = document.querySelector('.zona-soltar');

const arquivosEscolhidos = [];

const caixasPorArquivo = new Map();

const padroes = [
    { campo: campoLargura, chave: 'largura', valor: '1080' },
    { campo: marcaDagua, chave: 'marca', valor: '' },
    { campo: posicaoHorizontal, chave: 'posicao-horizontal', valor: 'left' },
    { campo: posicaoVertical, chave: 'posicao-vertical', valor: 'bottom' },
    { campo: corMarca, chave: 'cor', valor: '#ffffff' },
    { campo: formatoSaida, chave: 'formato', valor: 'jpeg' },
    { campo: deslizante, chave: 'qualidade', valor: '80' },
    { campo: opacidadeMarca, chave: 'opacidade', valor: '100' },
    { campo: tamanhoMarca, chave: 'tamanho', valor: '24' },
    { campo: downloadOpcoes, chave: 'entrega', valor: 'separados' },
    { campo: tamanhoLogo, chave: 'tamanho-logo', valor: '20' }
];

let concluidas = 0;
let tamanhoAntes = 0;
let tamanhoDepois = 0;
let fotoPrevia = null;
let imagemLogo = null;
let desenhoAgendado = false;
let zip;

function mostrarImagens(arquivos) {
    for (const arquivo of arquivos) {
        if (!arquivo.type.startsWith('image')) {
            continue;
        }

        const repetida = arquivosEscolhidos.some((existente) => 
            existente.name === arquivo.name && existente.size === arquivo.size
        );

        if (repetida) {
            continue;
        }

        arquivosEscolhidos.push(arquivo);

        const caixa = document.createElement('div');
        caixa.classList.add('caixa');

        caixasPorArquivo.set(arquivo, caixa);

        const excluirBtn = document.createElement('button');
        excluirBtn.classList.add('excluirBtn');
        excluirBtn.type = 'button';
        excluirBtn.textContent = '×';

        const imagem = document.createElement('img');
        imagem.src = URL.createObjectURL(arquivo);
        imagem.alt = arquivo.name;

        caixa.appendChild(imagem);
        caixa.appendChild(excluirBtn);
        galeria.appendChild(caixa);

        excluirBtn.addEventListener('click', () => {
            caixa.remove();

            const posicao = arquivosEscolhidos.indexOf(arquivo);
            arquivosEscolhidos.splice(posicao, 1);
            caixasPorArquivo.delete(arquivo);

            atualizarContador();
            carregarPrevia();
        });
    }

    atualizarContador();
    carregarPrevia();
}

function desenharFoto(foto, canvasAlvo) {
    const pincelAlvo = canvasAlvo.getContext('2d');

    const novaLargura = Math.min(Number(campoLargura.value), foto.width);
    const novaAltura = Math.round(foto.height * novaLargura / foto.width);
    const margem = 20;

    canvasAlvo.width = novaLargura;
    canvasAlvo.height = novaAltura;

    pincelAlvo.drawImage(foto, 0, 0, novaLargura, novaAltura);

    if (imagemLogo !== null) {
        const larguraLogo = tamanhoLogo.value / 100 * novaLargura;
        const alturaLogo = larguraLogo * imagemLogo.height / imagemLogo.width;
        
        let x;
        let y;

        if (posicaoHorizontal.value === 'left') {
            x = margem;
        } else if (posicaoHorizontal.value === 'center') {
            x = (novaLargura - larguraLogo) / 2;
        } else {
            x = novaLargura - margem - larguraLogo;
        }

        if (posicaoVertical.value === 'top') {
            y = margem;
        } else if (posicaoVertical.value === 'middle') {
            y = (novaAltura - alturaLogo) / 2;
        } else {
            y = novaAltura - margem - alturaLogo;
        }

        pincelAlvo.globalAlpha = opacidadeMarca.value / 100;

        pincelAlvo.drawImage(imagemLogo, x, y, larguraLogo, alturaLogo);
    } else if (marcaDagua.value.trim()) {
        pincelAlvo.font = `${tamanhoMarca.value}px sans-serif`;
        pincelAlvo.textAlign = posicaoHorizontal.value;
        pincelAlvo.textBaseline = posicaoVertical.value;

        let x;
        let y;

        if (posicaoHorizontal.value === 'left') {
            x = margem;
        } else if (posicaoHorizontal.value === 'center') {
            x = novaLargura / 2;
        } else {
            x = novaLargura - margem;
        }

        if (posicaoVertical.value === 'top') {
            y = margem;
        } else if (posicaoVertical.value === 'middle') {
            y = novaAltura / 2;
        } else {
            y = novaAltura - margem;
        }

        pincelAlvo.fillStyle = corMarca.value;
        pincelAlvo.globalAlpha = opacidadeMarca.value / 100;
        pincelAlvo.fillText(marcaDagua.value, x, y);
    }
}

function processarFoto(arquivo) {
    const foto = new Image();

    foto.onload = () => {
        const formato = formatoSaida.value;

        desenharFoto(foto, tela);

        const qualidade = Number(deslizante.value) / 100;

        const resultado = tela.toDataURL(`image/${formato}`, qualidade);

        const posicaoPonto = arquivo.name.lastIndexOf('.');
        const nomeSemExtensao = arquivo.name.slice(0, posicaoPonto);

        const nomeFinal = `${nomeSemExtensao}-pixel-lote.${formato}`;

        if (downloadOpcoes.value === 'zip') {
            let nomeNoZip = nomeFinal;
            let numero = 2;

            while (zip.file(nomeNoZip)) {
                nomeNoZip = `${nomeSemExtensao}-pixel-lote-${numero}.${formato}`;
                numero++;
            }

            zip.file(nomeNoZip, resultado.split(',')[1], { base64: true });
        } else {
            const downloadLink = document.createElement('a');
            downloadLink.href = resultado;
            downloadLink.download = nomeFinal;
            downloadLink.click();
        }

        concluidas++;

        atualizarProgresso();

        tamanhoAntes += arquivo.size;

        const tamanhoDestaFoto = resultado.length * 3 / 4;

        tamanhoDepois += tamanhoDestaFoto;

        const caixa = caixasPorArquivo.get(arquivo);

        const textoTamanho = document.createElement('span');
        textoTamanho.classList.add('tamanho-foto');
        textoTamanho.textContent = `${formatarTamanho(arquivo.size)} → ${formatarTamanho(tamanhoDestaFoto)}`;

        caixa.appendChild(textoTamanho);

        if (concluidas === arquivosEscolhidos.length) {
            processarBtn.textContent = 'Processar todas';
        
            processarBtn.disabled = false;
            limparBtn.disabled = false;
            bloquearExcluir(false);

            const economia = (tamanhoAntes - tamanhoDepois) / tamanhoAntes * 100;

            valorAntes.textContent = formatarTamanho(tamanhoAntes);
            valorDepois.textContent = formatarTamanho(tamanhoDepois);
            resumo.hidden = false;

            if (economia < 0) {
                rotuloEconomia.textContent = 'Aumento';
                valorEconomia.textContent = `${Math.abs(economia).toFixed(0)}%`;
                valorEconomia.classList.add('aumento');
            } else {
                rotuloEconomia.textContent = 'Economia';
                valorEconomia.textContent = `${economia.toFixed(0)}%`;
                valorEconomia.classList.remove('aumento');
            }

            if (downloadOpcoes.value === 'zip') {
                zip.generateAsync({ type: 'blob' }).then((conteudo) => {
                    const linkZip = document.createElement('a');
                    linkZip.href = URL.createObjectURL(conteudo);
                    linkZip.download = 'pixel-lote.zip';
                    linkZip.click();
                });
            }
        }
    };

    foto.src = URL.createObjectURL(arquivo);
}

function atualizarContador() {
    const quantidade = galeria.children.length;
    const palavra = quantidade === 1 ? 'imagem' : 'imagens';
    contador.textContent = `${quantidade} ${palavra}`;
}

function bloquearExcluir(bloqueado) {
    const botoes = document.querySelectorAll('.excluirBtn');

    for (const botao of botoes) {
        botao.disabled = bloqueado;
    }
}

function formatarTamanho(bytes) {
    if (bytes < 1024 * 1024) {
        return `${(bytes / 1024).toFixed(0)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} MB`;
}

function atualizarProgresso() {
    processarBtn.textContent = `Processando ${concluidas} de ${arquivosEscolhidos.length}...`;
}

function lembrarCampo(campo, chave) {
    campo.addEventListener('input', () => {
        localStorage.setItem(chave, campo.value);
    });

    const salvo = localStorage.getItem(chave);

    if (salvo !== null) {
        campo.value = salvo;
    }
}

function desenharPrevia() {
    if (fotoPrevia === null) {
        return;
    }

    desenharFoto(fotoPrevia, canvasPrevia);
}

function carregarPrevia() {
    if (arquivosEscolhidos.length === 0) {
        fotoPrevia = null;
        areaPrevia.hidden = true;
        return;
    }

    const foto = new Image();

    foto.onload = () => {
        fotoPrevia = foto;
        areaPrevia.hidden = false;
        desenharPrevia();
    };

    foto.src = URL.createObjectURL(arquivosEscolhidos[0]);
}

function agendarPrevia() {
    if (desenhoAgendado) {
        return;
    }

    desenhoAgendado = true;

    requestAnimationFrame(() => {
        desenhoAgendado = false;
        desenharPrevia();
    });
}

function atualizarQualidade() {
    if (formatoSaida.value === 'png') {
        deslizante.disabled = true;
    } else {
        deslizante.disabled = false;
    }
}

function limparTamanhos() {
    const textos = document.querySelectorAll('.tamanho-foto');

    for (const texto of textos) {
        texto.remove();
    }
}

function removerLogo() {
    imagemLogo = null;
    logoMarca.value = '';
    agendarPrevia();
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

    const larguraDigitada = Number(campoLargura.value);
    
    if (larguraDigitada <= 0) {
        alert('Digite uma largura maior que 0');
        return;
    }

    concluidas = 0;
    tamanhoAntes = 0;
    tamanhoDepois = 0;
    zip = new JSZip();

    limparTamanhos();
    atualizarProgresso();

    processarBtn.disabled = true;
    limparBtn.disabled = true;
    bloquearExcluir(true);
    resumo.hidden = true;

    for (const arquivo of arquivosEscolhidos) {
        processarFoto(arquivo);
    }
});

limparBtn.addEventListener('click', () => {
    arquivosEscolhidos.splice(0, arquivosEscolhidos.length);
    galeria.textContent = '';
    atualizarContador();
    carregarPrevia();

    resumo.hidden = true;

    caixasPorArquivo.clear();
});

opacidadeMarca.addEventListener('input', () => {
    opacidadePorcentagem.textContent = opacidadeMarca.value;
});

formatoSaida.addEventListener('input', () => {
    atualizarQualidade();        
});

restaurarBtn.addEventListener('click', () => {
    for (const padrao of padroes) {
        padrao.campo.value = padrao.valor;
        localStorage.removeItem(padrao.chave);
    }

    porcentagem.textContent = deslizante.value;
    opacidadePorcentagem.textContent = opacidadeMarca.value;
    tamanhoPx.textContent = tamanhoMarca.value;
    tamanhoPorcentagem.textContent = tamanhoLogo.value;
    atualizarQualidade();
    removerLogo();
});

tamanhoMarca.addEventListener('input', () => {
    tamanhoPx.textContent = tamanhoMarca.value;
});

logoMarca.addEventListener('change', () => {
    const arquivoLogo = logoMarca.files[0];

    if (!arquivoLogo) {
        imagemLogo = null;
        agendarPrevia();
        return;
    }

    const logo = new Image();

    logo.onload = () => {
        imagemLogo = logo;
        agendarPrevia();
    };

    logo.src = URL.createObjectURL(arquivoLogo);
});

tamanhoLogo.addEventListener('input', () => {
    tamanhoPorcentagem.textContent = tamanhoLogo.value;
});

removerLogoBtn.addEventListener('click', () => {
    removerLogo();
});

const tela = document.createElement('canvas');

const camposDaPrevia = [ campoLargura, marcaDagua, posicaoHorizontal, posicaoVertical, corMarca, opacidadeMarca, tamanhoMarca, tamanhoLogo ];

for (const campo of camposDaPrevia) {
    campo.addEventListener('input', agendarPrevia);
}

lembrarCampo(campoLargura, 'largura');
lembrarCampo(marcaDagua, 'marca');
lembrarCampo(posicaoHorizontal, 'posicao-horizontal');
lembrarCampo(posicaoVertical, 'posicao-vertical');
lembrarCampo(corMarca, 'cor');
lembrarCampo(formatoSaida, 'formato');
lembrarCampo(downloadOpcoes, 'entrega');

lembrarCampo(deslizante, 'qualidade');
porcentagem.textContent = deslizante.value;

lembrarCampo(opacidadeMarca, 'opacidade');
opacidadePorcentagem.textContent = opacidadeMarca.value;

lembrarCampo(tamanhoMarca, 'tamanho');
tamanhoPx.textContent = tamanhoMarca.value;

lembrarCampo(tamanhoLogo, 'tamanho-logo');
tamanhoPorcentagem.textContent = tamanhoLogo.value;

atualizarQualidade();
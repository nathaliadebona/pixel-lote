# Pixel Lote 🖼️

Um editor de imagens em lote que roda direto no navegador: a pessoa solta várias fotos, escolhe a largura, a qualidade e uma marca-d'água, e baixa todas já prontas. Nenhuma imagem é enviada para servidor, tudo acontece no próprio computador.

Pensado e construído como projeto de aprendizado, com HTML, CSS e JavaScript puro (sem frameworks). O visual é de um estúdio escuro, para destacar as fotos.

https://nathaliadebona.github.io/pixel-lote/

## Funcionalidades

- Escolha de várias imagens pelo clique ou arrastando e soltando na zona de soltar
- Arquivos que não são imagem são ignorados
- Miniaturas em uma grade que se ajusta à largura da tela
- Contador de imagens no topo, com singular e plural
- Redimensionamento pela largura escolhida, mantendo a proporção da foto
- Controle de qualidade de 10 a 100, que comprime a imagem
- Marca-d'água de texto no canto inferior esquerdo
- Botão "Processar todas": processa cada imagem e baixa um arquivo por foto
- Cada arquivo baixado mantém o nome da foto original, como `praia-pixel-lote.jpg`
- Aviso quando se clica em processar sem nenhuma imagem escolhida
- Layout responsivo (celular e computador)
- Navegação pelo teclado na zona de soltar, com destaque ao focar

## Como usar

1. Escolha as fotos clicando na zona de soltar ou arrastando os arquivos até ela.
2. Defina a **largura** em pixels. A altura é calculada para manter a proporção.
3. Ajuste a **qualidade**: quanto menor, menor o arquivo.
4. Se quiser, escreva o texto da **marca-d'água**.
5. Clique em **Processar todas**. O navegador baixa uma imagem por foto.

Se o navegador perguntar se permite baixar vários arquivos, aceite.

## Como funciona

- Cada foto é desenhada em um `canvas` escondido, já no novo tamanho
- O texto da marca-d'água é escrito por cima, depois da foto
- O `canvas` é convertido em JPEG com a qualidade escolhida e baixado por um link criado pelo JavaScript

## Limitações

- O arquivo final é sempre JPEG: partes transparentes de PNGs ficam com fundo preto
- A largura vale para todas as fotos e não há trava para ampliar além do tamanho original
- A marca-d'água é branca e fica sempre no mesmo canto, então pode sumir em fotos claras
- Não dá para remover uma imagem da lista: para recomeçar, recarregue a página
- Escolher a mesma foto duas vezes a coloca duas vezes na lista

## Tecnologias

- HTML5, CSS3 (Flexbox, Grid, variáveis CSS, media query) e JavaScript puro
- `canvas` (`drawImage`, `fillText`, `toDataURL`), eventos de arrastar e soltar e `URL.createObjectURL`
- [Pixelify Sans](https://fonts.google.com/specimen/Pixelify+Sans) e [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) (Google Fonts)

## Estrutura do projeto

```
index.html   Estrutura da página: topo, zona de soltar, galeria e painel de ajustes
style.css    Estilos, com cores e fontes em variáveis, e a versão para celular
script.js    Escolha e arrastar de imagens, miniaturas, canvas, lote e download
```

## Rodando localmente

1. Clone o repositório.
2. Abra o `index.html` no navegador.

Não precisa instalar dependências.

## Roadmap

Ideias, ainda não implementadas:

- Baixar tudo em um único `.zip`
- Remover imagens da lista
- Escolher a posição, a cor e o tamanho da marca-d'água
- Escolher o formato de saída (JPEG, PNG ou WebP)

## Prints

### Desktop
Zona de soltar e miniaturas à esquerda, painel de ajustes à direita.

![Pixel Lote no computador: topo com o contador de 4 imagens, zona de soltar, quatro miniaturas de paisagens e o painel de ajustes com largura, qualidade, marca-d'água preenchida e o botão Processar todas](screenshots/desktop.png)

### Zona de soltar
A borda fica verde ao passar o mouse, ao arrastar ou ao focar pelo teclado.

![Zona de soltar com a borda tracejada em verde-limão, destacada, acima de quatro miniaturas de paisagens](screenshots/zona.png)

### Mobile
No celular, o painel de ajustes desce para baixo das imagens.

<img src="screenshots/mobile.png" width="320" alt="Pixel Lote no celular: zona de soltar, quatro miniaturas em duas colunas e painel de ajustes empilhados">

### Resultado
Uma imagem processada, com o texto da marca-d'água no canto inferior esquerdo.

![Paisagem de montanhas e rio ao entardecer, baixada depois de processada, com a marca-d'água @nathaliadebona no canto inferior esquerdo](screenshots/resultado.jpg)

## Licença

[MIT](LICENSE)

---

Projeto de aprendizado, construído por [Nathalia](https://github.com/nathaliadebona). Portfólio: [nathaliadebona.github.io/portfolio](https://nathaliadebona.github.io/portfolio/).

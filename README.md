# Pixel Lote 🖼️

Um editor de imagens em lote que roda direto no navegador: a pessoa solta várias fotos, escolhe a largura, a qualidade e uma marca-d'água, e baixa todas já prontas. Nenhuma imagem é enviada para servidor, tudo acontece no próprio computador.

Pensado e construído como projeto de aprendizado, com HTML, CSS e JavaScript puro (sem frameworks). O visual é de um estúdio escuro, para destacar as fotos.

https://nathaliadebona.github.io/pixel-lote/

## Funcionalidades

- Escolha de várias imagens pelo clique ou arrastando e soltando na zona de soltar
- Arquivos que não são imagem são ignorados
- Miniaturas em uma grade que se ajusta à largura da tela
- Botão × em cada miniatura para remover uma imagem antes de processar
- Botão "Limpar tudo" para esvaziar a lista de uma vez
- Contador de imagens no topo, com singular e plural, anunciado por leitores de tela
- Redimensionamento pela largura escolhida, mantendo a proporção da foto
- Imagens menores que a largura escolhida mantêm o tamanho original, sem serem esticadas
- Controle de qualidade de 10 a 100, que comprime a imagem
- Marca-d'água de texto no canto inferior esquerdo, desenhada só quando o campo tem texto
- Botão "Processar todas": processa cada imagem e baixa um arquivo por foto
- Durante o processamento, o botão mostra "Processando..." e os botões de limpar e remover ficam bloqueados
- Cada arquivo baixado mantém o nome da foto original, como `praia-pixel-lote.jpg`
- Resumo ao final do processamento com o tamanho total antes e depois (em KB ou MB) e a economia em porcentagem; se o resultado ficar maior que o original, o rótulo muda para "Aumento" e o valor ganha uma cor de aviso
- Avisos quando se clica em processar sem nenhuma imagem ou com a largura vazia, zero ou negativa
- Layout responsivo (celular e computador)
- Navegação pelo teclado em toda a interface, com destaque ao focar

## Como usar

1. Escolha as fotos clicando na zona de soltar ou arrastando os arquivos até ela.
2. Se alguma foto não deve entrar, clique no **×** da miniatura. Para recomeçar, use **Limpar tudo**.
3. Defina a **largura** em pixels. A altura é calculada para manter a proporção, e fotos menores que a largura não são ampliadas.
4. Ajuste a **qualidade**: quanto menor, menor o arquivo.
5. Se quiser, escreva o texto da **marca-d'água**.
6. Clique em **Processar todas**. O navegador baixa uma imagem por foto.
7. Veja o **resumo** abaixo do botão: quanto as fotos pesavam, quanto pesam agora e quanto você economizou.

Se o navegador perguntar se permite baixar vários arquivos, aceite.

## Como funciona

- Os arquivos escolhidos ficam guardados em uma lista, e cada miniatura tem um botão que a tira da tela e da lista
- A nova largura é a menor entre a largura pedida e a original, e a altura é calculada pela proporção e arredondada
- Cada foto é desenhada em um `canvas` escondido, já no novo tamanho
- O texto da marca-d'água é escrito por cima, depois da foto, se houver texto
- O `canvas` é convertido em JPEG com a qualidade escolhida e baixado por um link criado pelo JavaScript
- Como o carregamento de cada foto é assíncrono, um contador de imagens concluídas indica quando o último download terminou e os botões voltam a ser liberados
- O tamanho "antes" vem do tamanho de cada arquivo escolhido, e o "depois" é estimado a partir do texto em base64 gerado pelo `canvas` (cada 3 bytes viram 4 caracteres)
- Os totais são somados a cada foto e só aparecem no resumo quando a última termina

## Limitações

- O arquivo final é sempre JPEG: partes transparentes de PNGs ficam com fundo preto
- A largura vale para todas as fotos
- A marca-d'água é branca e fica sempre no mesmo canto, então pode sumir em fotos claras
- Escolher a mesma foto duas vezes a coloca duas vezes na lista
- Cada foto é baixada como um arquivo separado, sem opção de `.zip`
- O tamanho "depois" do resumo é uma estimativa: pode diferir em poucos bytes do arquivo salvo

## Tecnologias

- HTML5, CSS3 (Flexbox, Grid, variáveis CSS, media query) e JavaScript puro
- `canvas` (`drawImage`, `fillText`, `toDataURL`), eventos de arrastar e soltar e `URL.createObjectURL`
- Acessibilidade: `aria-live` no contador e `:focus-visible` nos controles
- [Pixelify Sans](https://fonts.google.com/specimen/Pixelify+Sans) e [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) (Google Fonts)

## Estrutura do projeto

```
index.html   Estrutura da página: topo, zona de soltar, galeria e painel de ajustes
style.css    Estilos, com cores e fontes em variáveis, e a versão para celular
script.js    Escolha e arrastar de imagens, miniaturas, remoção, canvas, lote, download e resumo de tamanho
```

## Rodando localmente

1. Clone o repositório.
2. Abra o `index.html` no navegador.

Não precisa instalar dependências.

## Roadmap

Ideias, ainda não implementadas:

- Baixar tudo em um único `.zip`
- Mostrar o tamanho antes e depois de cada foto, e não só do lote
- Salvar as configurações (largura, qualidade e marca-d'água) no navegador
- Escolher a posição, a cor e o tamanho da marca-d'água
- Escolher o formato de saída (JPEG, PNG ou WebP)

## Prints

### Desktop
Zona de soltar e miniaturas à esquerda, painel de ajustes à direita, com o resumo de tamanho depois de processar.

![Pixel Lote no computador: topo com o contador de 3 imagens, título Imagens com o botão Limpar tudo, zona de soltar, três miniaturas de paisagens com o botão × no canto e o painel de ajustes com largura, qualidade, marca-d'água preenchida e o botão Processar todas, e abaixo dele o resumo com o tamanho antes, depois e a economia de 96% em verde-limão](screenshots/desktop.png)

### Zona de soltar
A borda fica verde ao passar o mouse, ao arrastar ou ao focar pelo teclado.

![Zona de soltar com a borda tracejada em verde-limão, destacada, abaixo do título Imagens e do botão Limpar tudo, com a lista ainda vazia](screenshots/zona.png)

### Mobile
No celular, o painel de ajustes desce para baixo das imagens.

<img src="screenshots/mobile.png" width="320" alt="Pixel Lote no celular: título Imagens com o botão Limpar tudo, zona de soltar e painel de ajustes empilhados">

### Resultado
Uma imagem processada, com o texto da marca-d'água no canto inferior esquerdo.

![Paisagem de montanhas e rio ao entardecer, baixada depois de processada, com a marca-d'água @nathaliadebona no canto inferior esquerdo](screenshots/resultado.jpg)

## Licença

[MIT](LICENSE)

---

Projeto de aprendizado, construído por [Nathalia](https://github.com/nathaliadebona). Portfólio: [nathaliadebona.github.io/portfolio](https://nathaliadebona.github.io/portfolio/).

# Pixel Lote 🖼️

Um editor de imagens em lote que roda direto no navegador: a pessoa solta várias fotos, escolhe a largura, o formato, a qualidade e uma marca-d'água, vê uma prévia ao vivo e baixa todas já prontas. Nenhuma imagem é enviada para servidor, tudo acontece no próprio computador.

Pensado e construído como projeto de aprendizado, com HTML, CSS e JavaScript puro (sem frameworks). O visual é de um estúdio escuro, para destacar as fotos.

https://nathaliadebona.github.io/pixel-lote/

## Funcionalidades

- Escolha de várias imagens pelo clique ou arrastando e soltando na zona de soltar
- Arquivos que não são imagem são ignorados, e a mesma foto (mesmo nome e tamanho) não entra duas vezes na lista
- Miniaturas em uma grade que se ajusta à largura da tela
- Botão × em cada miniatura para remover uma imagem antes de processar
- Botão "Limpar tudo" para esvaziar a lista de uma vez
- Contador de imagens no topo, com singular e plural, anunciado por leitores de tela
- Redimensionamento pela largura escolhida, mantendo a proporção da foto
- Imagens menores que a largura escolhida mantêm o tamanho original, sem serem esticadas
- Escolha do formato de saída: JPEG, PNG ou WebP
- Controle de qualidade de 10 a 100, que comprime a imagem; no PNG, que não usa compressão com perda, o controle fica desabilitado
- Marca-d'água de texto, desenhada só quando o campo tem texto
- Estilos da marca-d'água em um bloco que abre e fecha: posição horizontal (esquerda, centro, direita), posição vertical (topo, meio, base), cor, opacidade e tamanho da letra
- Prévia ao vivo da primeira imagem da lista, que se atualiza enquanto você muda o texto, a posição, a cor, a opacidade ou a largura
- As configurações do painel ficam salvas no navegador e voltam quando a página é aberta de novo
- Botão **Restaurar padrão**, que devolve todas as configurações ao início sem perder as fotos escolhidas
- Opção de entrega: arquivos separados (um download por foto) ou um único arquivo `.zip` com tudo dentro
- Botão "Processar todas": processa cada imagem e baixa o resultado conforme a opção de entrega
- Durante o processamento, o botão mostra o andamento ("Processando 2 de 5...") e os botões de limpar e remover ficam bloqueados
- Cada arquivo baixado mantém o nome da foto original, como `praia-pixel-lote.jpg` (ou `.png`, `.webp`, conforme o formato); no `.zip`, fotos de mesmo nome ganham um número (`praia-pixel-lote-2.jpg`) para nenhuma ser sobrescrita
- Depois de processar, cada miniatura mostra o tamanho da própria foto antes e depois (por exemplo, `2,4 MB → 310 KB`)
- Resumo ao final do processamento com o tamanho total antes e depois (em KB ou MB) e a economia em porcentagem; se o resultado ficar maior que o original, o rótulo muda para "Aumento" e o valor ganha uma cor de aviso
- Avisos quando se clica em processar sem nenhuma imagem ou com a largura vazia, zero ou negativa
- Layout responsivo (celular e computador)
- Navegação pelo teclado em toda a interface, com destaque ao focar

## Como usar

1. Escolha as fotos clicando na zona de soltar ou arrastando os arquivos até ela.
2. Se alguma foto não deve entrar, clique no **×** da miniatura. Para recomeçar, use **Limpar tudo**.
3. Defina a **largura** em pixels. A altura é calculada para manter a proporção, e fotos menores que a largura não são ampliadas.
4. Escolha o **formato de saída** e ajuste a **qualidade**: quanto menor a qualidade, menor o arquivo (no PNG a qualidade não se aplica).
5. Se quiser, escreva o texto da **marca-d'água** e abra **Estilos da marca-d'água** para mudar posição, cor, opacidade e tamanho da letra. A **prévia** mostra o resultado na primeira foto enquanto você ajusta.
6. Escolha a **opção de download**: arquivos separados ou um único `.zip`.
7. Clique em **Processar todas**. O navegador baixa as imagens, uma por foto ou todas dentro do `.zip`.
8. Veja o **resumo** abaixo do botão: quanto as fotos pesavam, quanto pesam agora e quanto você economizou.

Se escolher arquivos separados e o navegador perguntar se permite baixar vários arquivos, aceite. Com o `.zip`, é um download só.

## Como funciona

- Os arquivos escolhidos ficam guardados em uma lista, e cada miniatura tem um botão que a tira da tela e da lista
- Um `Map` liga cada arquivo à sua miniatura, para que o tamanho de cada foto seja escrito na caixa certa depois de processar; os pares saem do `Map` ao remover uma foto ou limpar tudo
- A nova largura é a menor entre a largura pedida e a original, e a altura é calculada pela proporção e arredondada
- Uma única função desenha a foto em qualquer `canvas`: no novo tamanho, com a marca-d'água por cima, se houver texto. A posição vira `textAlign` e `textBaseline`, a cor vira `fillStyle`, a opacidade vira `globalAlpha` e o tamanho da letra entra na propriedade `font`
- Para processar, ela desenha em um `canvas` escondido; para a prévia, desenha no `canvas` da tela
- A prévia guarda a primeira foto da lista e redesenha quando um campo do painel muda, no máximo uma vez por quadro (`requestAnimationFrame`), para o seletor de cor não travar
- O `canvas` é convertido para o formato escolhido (`image/jpeg`, `image/png` ou `image/webp`) e baixado por um link criado pelo JavaScript
- No modo `.zip`, um `JSZip` é criado uma vez por lote e cada foto entra nele (a parte em base64 do `toDataURL`, sem a etiqueta antes da vírgula); quando a última termina, o zip é gerado de forma assíncrona (`.then`) e baixado em um único arquivo
- Antes de adicionar uma foto ao zip, um laço `while` confere se o nome já existe e, se existir, acrescenta `-2`, `-3` e assim por diante
- As configurações são gravadas no `localStorage` a cada mudança e lidas quando a página abre
- Uma lista de padrões guarda, para cada campo, a chave do `localStorage` e o valor inicial; ao restaurar, o app percorre a lista, devolve o valor, apaga a chave com `removeItem` e atualiza os textos de porcentagem, o deslizante de qualidade e a prévia, sem recarregar a página
- Como o carregamento de cada foto é assíncrono, um contador de imagens concluídas indica quando o último download terminou e os botões voltam a ser liberados
- O tamanho "antes" vem do tamanho de cada arquivo escolhido, e o "depois" é estimado a partir do texto em base64 gerado pelo `canvas` (cada 3 bytes viram 4 caracteres)
- Os totais são somados a cada foto e só aparecem no resumo quando a última termina

## Limitações

- No JPEG, partes transparentes de PNGs ficam com fundo preto; para manter a transparência, use PNG ou WebP
- A largura vale para todas as fotos
- A marca-d'água é só de texto, com a fonte padrão do navegador
- A prévia mostra só a primeira foto da lista
- Fotos diferentes com o mesmo nome e tamanho são tratadas como repetidas
- A opção `.zip` depende do JSZip, carregado de um CDN, então precisa de internet na primeira abertura
- O tamanho "depois" do resumo é uma estimativa: pode diferir em poucos bytes do arquivo salvo

## Tecnologias

- HTML5, CSS3 (Flexbox, Grid, variáveis CSS, media query) e JavaScript puro
- [JSZip](https://stuk.github.io/jszip/), carregado por CDN, para montar o arquivo `.zip`
- `canvas` (`drawImage`, `fillText`, `globalAlpha`, `toDataURL`), eventos de arrastar e soltar, `URL.createObjectURL`, `requestAnimationFrame`, `localStorage` e promessas (`.then`)
- Acessibilidade: `aria-live` no contador e no resumo, `role="img"` com descrição na prévia e `:focus-visible` nos controles
- [Pixelify Sans](https://fonts.google.com/specimen/Pixelify+Sans) e [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) (Google Fonts)

## Estrutura do projeto

```
index.html   Estrutura da página: topo, zona de soltar, galeria e painel de ajustes
style.css    Estilos, com cores e fontes em variáveis, e a versão para celular
script.js    Escolha e arrastar de imagens, miniaturas, remoção, canvas, prévia ao vivo, lote, download (separado ou em zip), resumo de tamanho e configurações salvas
```

## Rodando localmente

1. Clone o repositório.
2. Abra o `index.html` no navegador.

Não precisa instalar nada: o JSZip é carregado direto de um CDN.

## Roadmap

Ideias, ainda não implementadas:

- Usar uma imagem (logo) como marca-d'água

## Prints

### Desktop
Zona de soltar, miniaturas com o tamanho de cada foto e a prévia ao vivo à esquerda; painel de ajustes à direita, com o bloco de estilos da marca-d'água aberto e o resumo do lote depois de processar.

![Pixel Lote no computador: topo com o contador de 3 imagens, título Imagens com o botão Limpar tudo, zona de soltar e três miniaturas de paisagens com o botão × no canto, cada uma com o tamanho antes e depois embaixo (4,5 MB → 1,3 MB, 1,6 MB → 745 KB e 6,3 MB → 1,2 MB). Abaixo, a prévia da primeira foto com a marca-d'água @nathaliadebona no centro do topo. À direita, o painel de ajustes com largura, qualidade, marca-d'água, os estilos abertos (posição horizontal, posição vertical, cor e opacidade), o formato de saída WebP e o botão Processar todas, com o resumo mostrando 12,3 MB antes, 3,2 MB depois e a economia de 74% em verde-limão](screenshots/desktop.png)

### Zona de soltar
A borda fica verde ao passar o mouse, ao arrastar ou ao focar pelo teclado.

![Zona de soltar com a borda tracejada em verde-limão, destacada, abaixo do título Imagens e do botão Limpar tudo, com a lista ainda vazia](screenshots/zona.png)

### Mobile
No celular, o painel de ajustes desce para baixo das imagens e da prévia.

<img src="screenshots/mobile.png" width="320" alt="Pixel Lote no celular: título Imagens com o botão Limpar tudo, zona de soltar, três miniaturas, a prévia da primeira foto com a marca-d'água e, abaixo, o painel de ajustes empilhado com largura, qualidade, marca-d'água, formato de saída e o botão Processar todas">

### Resultado
Uma imagem processada, com o texto da marca-d'água no canto inferior esquerdo (a posição padrão).

![Paisagem de montanhas e rio ao entardecer, baixada depois de processada, com a marca-d'água @nathaliadebona no canto inferior esquerdo](screenshots/resultado.jpg)

## Licença

[MIT](LICENSE)

---

Projeto de aprendizado, construído por [Nathalia](https://github.com/nathaliadebona). Portfólio: [nathaliadebona.github.io/portfolio](https://nathaliadebona.github.io/portfolio/).

# Ritmos Afro-Brasileiros: Capoeira, Ijexá e Maculelê

Site estático (HTML, CSS e JavaScript puro, sem frameworks e sem build) sobre a história, os instrumentos, as vestimentas e os significados da **Capoeira**, do **Ijexá** e do **Maculelê**.

Trabalho escolar feito por **Bruno, Davi Felipe, Lucas e Pedro**.

🔗 Site publicado: https://hdnw-create.github.io/artes/

## Estrutura

```
index.html                 página única com todas as seções
css/style.css              estilos (paleta em variáveis no :root, modo claro opcional)
js/main.js                 menu, seção ativa, animações, abas, lightbox e quiz
img/                       ilustrações em SVG e ícone do site
ferramentas/baixar-fotos.sh  baixa as fotos do Pexels para img/ (opcional)
.nojekyll                  faz o GitHub Pages servir os arquivos como estão
```

Todos os caminhos são relativos (`css/style.css`, `img/...`), então o site funciona em `https://hdnw-create.github.io/artes/`.

## Como ativar o GitHub Pages

1. No GitHub, abra o repositório e vá em **Settings > Pages**.
2. Em **Build and deployment > Source**, escolha **Deploy from a branch**.
3. Em **Branch**, escolha **main** e a pasta **/ (root)**. Clique em **Save**.
4. Espere 1 ou 2 minutos e abra https://hdnw-create.github.io/artes/.

## Fotos

As fotos são do [Pexels](https://www.pexels.com/license/) (uso gratuito) e os créditos de cada uma estão no rodapé do site, em "Créditos das imagens". Hoje elas são carregadas direto do servidor de imagens do Pexels, já otimizadas (largura máxima de 1600 px).

Para guardar as fotos dentro do repositório, na pasta `img/`, rode na raiz do projeto (precisa de `bash`, `curl` e `sed`, por exemplo no Git Bash, Linux ou macOS):

```bash
bash ferramentas/baixar-fotos.sh
git add -A && git commit -m "Fotos locais" && git push
```

O script baixa cada foto com um nome claro (ex.: `img/berimbau.jpg`) e troca os links do `index.html` pelos caminhos locais.

As imagens reais de Mestre Bimba e Mestre Pastinha aparecem em vídeos de arquivo do YouTube, e o maculelê tem uma ilustração marcada como tal.

## Sons

Cada ritmo (Capoeira, Ijexá e Maculelê) e cada instrumento (berimbau, atabaque, pandeiro, agogô, caxixi e agbê) tem uma gravação real, incorporada do YouTube com o título e o canal indicados abaixo do vídeo. O vídeo só carrega quando a pessoa toca nele, e só um toca por vez.

## Recursos

- Menu fixo com destaque da seção atual e menu hambúrguer no celular
- Modo claro/escuro salvo no navegador (`localStorage`)
- Animações de entrada que respeitam `prefers-reduced-motion`
- Comparação em 3 colunas (abas no celular)
- Fotos ampliáveis com legenda e crédito (fecha com Esc ou clique fora)
- Quiz de 5 perguntas com pontuação
- Sons reais de cada ritmo e de cada instrumento

## Referências

- [Ministério da Cultura: Roda de capoeira](https://www.gov.br/cultura/pt-br/assuntos/noticias-defeso-eleitoral/roda-de-capoeira-patrimonio-cultural-do-brasil-une-luta-danca-e-musica/)
- [Filhos de Gandhy](https://www.filhosdegandhy.com/)
- [SME Goiânia: Educação Física, Maculelê](https://sme.goiania.go.gov.br/conexaoescola/eaja/educacao-fisica-maculele/)

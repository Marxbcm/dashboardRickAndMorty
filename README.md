# Rick and Morty Dashboard

**Aluno:** Marx Beltrão  
**Matrícula:** 01851882

## 1. Descrição do projeto

O Rick and Morty Dashboard é uma aplicação web desenvolvida em React que consome a API pública de Rick and Morty.

O objetivo é apresentar informações sobre personagens e episódios da série, permitindo que o usuário pesquise, navegue e consulte os dados de maneira simples e organizada.

## 2. Tecnologias utilizadas

- JavaScript
- React 19.3.1
- React DOM 19.3.1
- Vite 8.4.3
- Plugin React do Vite 6.3.1
- HTML5
- CSS3

## 3. Ferramentas e requisitos

Para executar o projeto, é necessário ter instalado:

- Node.js 26.13.1
- npm 11.20.0
- Visual Studio Code (recomendado)
- Navegador atualizado
- Conexão com a internet

## 4. Instalação

1. Clone o repositório:

```bash
git clone https://github.com/SEU-USUARIO/dashboardRickAndMorty.git
```

2. Entre na pasta do projeto:

```bash
cd dashboardRickAndMorty
```

3. Instale as dependências:

```bash
npm install
```

## 5. Execução

Para iniciar a aplicação, execute:

```bash
npm run dev
```

O Vite disponibilizará um endereço local, normalmente:

```text
http://localhost:5173
```

Acesse esse endereço pelo navegador.

## 6. Funcionalidades

### Personagens
- Listagem de personagens.
- Exibição de imagem, nome, status, espécie e gênero.
- Exibição da origem e localização atual.
- Pesquisa por nome.
- Paginação entre os resultados.

### Episódios
- Listagem de episódios.
- Exibição do nome, código, data de lançamento e temporada.
- Pesquisa por nome.
- Paginação entre os resultados.

### Interface
- Navegação entre personagens e episódios.
- Indicador de carregamento.
- Mensagens para pesquisas sem resultados.
- Tratamento de erros.
- Layout responsivo.

## 7. API utilizada

O projeto utiliza a API pública Rick and Morty API.

Documentação oficial:

https://rickandmortyapi.com/documentation

Endpoints utilizados:

**Personagens:**
```text
https://rickandmortyapi.com/api/character
```

**Episódios:**
```text
https://rickandmortyapi.com/api/episode
```

A aplicação realiza as requisições diretamente à API, sem necessidade de backend próprio.

## 8. Conexão com a internet

É necessária uma conexão com a internet para carregar os personagens e episódios, pois os dados são obtidos diretamente da API pública.

## 9. Considerações finais

O projeto foi desenvolvido com React e Vite, aplicando conceitos de componentes, consumo de API, estados, efeitos, pesquisa e paginação.
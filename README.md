# Freelando

O Freelando é uma interface web responsiva para cadastro de freelancers. O projeto apresenta um formulário com nome, estado, cidade, e-mail e senha, além de cabeçalho, seleção de estado com todos os estados brasileiros e rodapé com redes sociais.

Esta versão é uma demonstração front-end criada com React. Os campos e botões ainda não enviam dados a um servidor e não possuem armazenamento ou autenticação.

## Tecnologias

- React
- Emotion
- React Grid System
- Create React App

## Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior
- npm, instalado junto com o Node.js

Você pode verificar a instalação no terminal:

```powershell
node --version
npm --version
```

## Executar na máquina

No Windows PowerShell, abra o terminal na pasta do projeto e execute:

```powershell
npm install
npm start
```

O navegador será aberto automaticamente em `http://localhost:3000`. Caso não abra, acesse esse endereço manualmente.

Se for a primeira execução ou você estiver sem internet, aguarde a instalação das dependências. `npm install` usa o arquivo `package-lock.json` para instalar as versões registradas pelo projeto.

## Comandos disponíveis

```powershell
npm start
```

Inicia o servidor de desenvolvimento com atualização automática.

```powershell
npm test
```

Executa os testes em modo interativo.

```powershell
npm run build
```

Gera a versão pronta para publicação na pasta `build/`.

## Estrutura principal

- `src/App.js`: composição da página e dados dos estados
- `src/componentes/`: componentes reutilizáveis da interface
- `src/componentes/ProvedorTema/ProvedorTema.jsx`: tema de cores, espaçamentos e fonte
- `public/`: arquivos estáticos e metadados da aplicação
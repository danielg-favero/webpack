# Webpack

Repositório de estudos do `Webpack` para aplicações javascript.

# 📑 Sumário

1. [O que é o Webpack?](#o-que-é-o-webpack)  
   - [Compatibilidade](#compatibilidade)  
2. [Iniciando o Webpack](#iniciando-o-webpack)  
3. [Configurações básicas](#configurações-básicas-do-webpack)  
4. [Entradas (Entry Point)](#entradas-entry-ou-entry-point)  
5. [Saída (Output)](#saída-output)  
6. [Loaders](#loaders)  
   - [CSS Loader](#css-loader)  
   - [SASS Loader](#sass-loader)  
   - [Image Loader](#image-loader)  
   - [Loader ES6+ (Babel)](#loader-de-funcionalidades-es6)  
   - [HTML Loader](#loader-html)  
   - [Loader de arquivos de texto](#loader-de-arquivos-de-texto)  
   - [Loader de JSON](#loader-de-json)  
7. [Plugins](#plugins)  
   - [Extrair CSS (MiniCSSExtractPlugin)](#extrair-css-para-arquivos-separados)  
   - [Minificar JS (TerserPlugin)](#minificar-arquivos-js)  
   - [Constantes Globais (DefinePlugin)](#constantes-globais)  
   - [Ler arquivos .env (DotenvPlugin)](#ler-arquivos-env)  
   - [Gerar HTML (HtmlWebpackPlugin)](#gerar-arquivo-html)  
   - [Resolvendo problemas de cache](#resolvendo-problemas-de-cache)  
8. [Modes](#modes)  
   - [Development](#development)  
   - [Production](#production)  
   - [Separando ambientes](#separando-ambientes)  
   - [Servidor de desenvolvimento](#criando-servidor-de-desenvolvimento)  
9. [Integrações](#integrações)  
   - [JQuery](#jquery)  
   - [Fontes externas](#fontes-externas)  
   - [Font Awesome](#ícones-do-font-awesome)  
   - [Bootstrap](#bootstrap)  
   - [React](#react)  
   - [Vue](#vue)  
   - [Typescript](#typescript)  
   - [Express](#express)  
10. [Recursos Avançados](#recursos-avançados-do-webpack)  
    - [Shimming](#shimming)  
    - [Melhorando performance](#melhorando-performance-do-build)  
    - [HMR (Hot Module Replacement)](#hmr-hot-module-replacement)  
    - [Code Splitting](#code-splitting)  
    - [Analisar bundle](#analisar-bundle)  
    - [Lazy Load](#lazy-load)  
11. [Module Federation](#module-federation)  

## O que é o Webpack?

É um *module bundler* (empacotador de módulos) que recebe entradas (arquivos / entries) e transforma eles em uma saída (*output*) que condensa esses entradas. 

É possível criar diferentes configurações para diferentes ambientes.

### Compatibilidade

- `node 10.13+`
- navegadores precisam suportar javascript `ES5` (para versões antigas é preciso usar o `polyfill`)

## Iniciando o Webpack

1. Criar um projeto com `npm`

```bash
npm init -y
```

2. Instalar as dependências do `webpack`

```bash
npm install webpack webpack-cli
```

3. Criar um arquivo `index.js` em algum lugar do projeto (o arquivo `index.js` é o *entrypoint default* do webpack).

4. Gerar o build do `index.js`

```bash
npx webpack
```

Também é possível criar um script dentro de `package.json` para gerar o build.

```json
{
    ...,
    "scripts": {
        ...
        "build": "webpack"
    },
    ...
}
```

## Configurações básicas do webpack

> *Um arquivo de configurações não é necessário para o `webpack` funcionar*

O `webpack` por *default* lê o arquivo `webpack.config.js`. Um exemplo básico de configurações do `webpack`

```js
const path = require('path')

module.exports = {
    // Arquivo de entrada
    entry: './src/index.js',

    // Pasta de saída dos arquivos após o build
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: 'bundle.js'
    }
}
```

## Entradas (Entry ou Entry Point)

É o arquivo de entrada do `webpack` onde as dependências são declaradas, por default é o `index.js`.

## Saída (Output)

É a saída (`bundle`) do `webpack`, por default ele fica em `dist/main.js` 

## Loaders

Recurso que permite o `webpack` processar diversos tipos de arquivos, além de `.js`. `Loaders` diferentes precisam ser instalados como dependências. Geralmente os `loaders` são dependências de desenvolvimento.

> ATENÇÃO: A ordem de importação dos loaders importa
> ATENÇÃO: Quanto menos loaders, mais rápido e otimizado o build será

### CSS Loader

Um `css loader` permite carregarmos um arquivo `.css` dentro de um arquivo `.js`, ou seja.

```js
import './example.css'
```

1. Instalar os loaders

```bash
npm install --save-dev style-loader css-loader
```

2. Atualizar o arquivo `webpack.config.js`

```js
module.exports = {
    // ...
    module: {
        rules: [
            {
                // Regra para buscar arquivos .css
                test: /\.css$/,
                use: [
                    'style-loader', 'css-loader'
                ]
            }
        ]
    }
    //...
}
```

3. Executar o build

```bash
npm run build
```

4. O arquivo `dist.js` adiciona os arquivos `.css` dentro do javascript, deixando tudo em apenas um único arquivo

### SASS Loader

Semelhante ao `loader` do css, mas será preciso adicionar o `sass-loader`.

1. Instalar os loaders

```bash
npm install --save-dev sass-loader sass
```

2. Atualizar o arquivo `webpack.config.js`

```js
module.exports = {
    // ...
    module: {
        rules: [
            {
                // Regra para buscar arquivos .scss
                test: /\.scss$/,
                use: [
                    'style-loader', 'css-loader', 'sass-loader'
                ]
            }, 
        ]
    }
    //...
}
```

3. Executar o build

```bash
npm run build
```

### Image Loader

É o mesmo `loader` que carrega outros arquivos.

1. Instalar o loader

```bash
npm install --save-dev file-loader
```

2. Atualizar o arquivo `webpack.config.js`

```js
module.exports = {
    // ...
    module: {
        rules: [
            {
                // Regra para buscar arquivos de imagens
                test: /\.(png|jpg|jpeg)$/,
                use: [
                    'file-loader'
                ]
            }
        ]
    }
    //...
}
```

3. Executar o build

```bash
npm run build
```

4. O `webpack` copia a imagem que importamos e cola ela dentro da pasta `dist`

### Loader de funcionalidades ES6+

Para essas funcionalidades é preciso utilizar o `babel-loader`

1. Instalar o loader

```bash
npm install --save-dev babel-loader @babel/preset-env @babel/plugin-proposal-object-rest-spread
```

2. Atualizar o arquivo `webpack.config.js`

```js
module.exports = {
    // ...
    module: {
        rules: [
            {
                // Regra para buscar arquivos .js
                test: /\.m?js$/,
                // Excluir arquivos para evitar comparações e transformações desnecessárias
                exclude: /(node_modules)/,
                use: {
                    loader: 'babel-loader',
                    options: {
                        presets: ['@babel/preset-env'],
                        plugins: ['@babel/plugin-proposal-object-rest-spread']
                    }
                }
            }
        ]
    }
    //...
}
```

3. Executar o build

```bash
npm run build
```

4. O `webpack` copia a imagem que importamos e cola ela dentro da pasta `dist`

### Loader HTML

É possível carregar arquivos `.html` dentro de um arquivo `.js` usando o `html-loader`

1. Instalar o loader

```bash
npm install --save-dev html-loader
```

2. Atualizar o arquivo `webpack.config.js`

```js
module.exports = {
    // ...
    module: {
        rules: [
            {
                // Regra para buscar arquivos .html
                test: /\.html$/,
                use: 'html-loader'
            }
        ]
    }
    //...
}
```

3. Executar o build

```bash
npm run build
```

### Loader de arquivos de texto

É possível carregar arquivos `.text` (ou outros arquivos tenham texto) dentro de um arquivo `.js` usando o `raw-loader`

1. Instalar o loader

```bash
npm install --save-dev raw-loader
```

2. Atualizar o arquivo `webpack.config.js`

```js
module.exports = {
    // ...
    module: {
        rules: [
            {
                // Regra para buscar arquivos .txt
                test: /\.txt$/,
                use: 'raw-loader'
            }
        ]
    }
    //...
}
```

3. Executar o build

```bash
npm run build
```

### Loader de JSON

Após a versão 2 do `webpack`, os arquivos `.json` possuem um loader nativo no `webpack`, usando apenas o `require`

## Plugins

Funcionalidades que podem ser adicionados nos projetos, como pro exemplo: minificador de arquivos javascript. Plugins diferentes precisam ser insatalados como dependências.

### Extrair CSS para arquivos separados

Para realizar isso é preciso usar o plugin `MiniCSSExtractPlugin`. Esse plugin vai entrar no lugar do `style-loader`.

1. Instalar o plugin

```bash
npm install --save-dev mini-css-extract-plugin
```

2. Atualizar o arquivo `webpack.config.js`

```js
const MiniCSSExtractPlugin = require('mini-css-extract-plugin')

module.exports = {
    // ...
    module: {
        rules: [
            {
                // Regra para buscar arquivos .css
                test: /\.css$/,
                use: [
                    MiniCSSExtractPlugin.loader, 'css-loader'
                ]
            }
        ]
    },
    plugins: [
        //...
        new MiniCSSExtractPlugin({
            // Arquivo que vai ser gerado no build
            filename: 'styles.css'
        })
        //...
    ]
    //...
}
```

3. Executar o build

```bash
npm run build
```

### Minificar arquivos JS

Para realizar isso é preciso usar o plugin `TerserPlugin`. Em modo de produção não é necessário, pois o `webpack` já faz minificação de arquivos `.js`.

1. Instalar o plugin

```bash
npm install --save-dev terser-webpack-plugin
```

2. Atualizar o arquivo `webpack.config.js`

```js
const TerserPlugin = require('terser-webpack-plugin')

module.exports = {
    // ...
    optimization: {
        minimize: true,
        minimizer: [new TerserPlugin()]
    },
    //...
}
```

3. Executar o build

```bash
npm run build
```

### Constantes Globais

Para realizar isso é preciso usar o plugin `DefinePlugin`. Ele é nativo do `webpack`, ou seja, não é preciso instalar dependências adicionais.

1. Atualizar o arquivo `webpack.config.js`

```js
const webpack = require('webpack')

module.exports = {
    // ...
    plugins: [
        // ...
        new webpack.DefinePlugin({
            // Definindo constantes globais
            VERSION: JSON.stringify('1.0.2'),
            PORT: JSON.stringify('3000')
        })
        // ...
    ]
    //...
}
```

3. Executar o build

```bash
npm run build
```

### Ler arquivos .env

Para realizar isso é preciso usar o plugin `DotenvPlugin`.

1. Instalar o plugin

```bash
npm install --save-dev dotenv-webpack
```

2. Atualizar o arquivo `webpack.config.js`

```js
const DotenvPlugin = require('dotenv-webpack')

module.exports = {
    // ...
    plugins: [
        // ...
        new DotenvPlugin()
        // ...
    ]
    //...
}
```

3. Executar o build

```bash
npm run build
```

### Gerar arquivo HTML

Para realizar isso é preciso usar o plugin `HtmlWebpackPlugin`. Com ele, um arquivo `.html` será gerado, sem precisar linkar nenhum arquivo da pasta `dist`

1. Instalar o plugin

```bash
npm install --save-dev html-webpack-plugin
```

2. Atualizar o arquivo `webpack.config.js`

```js
const HtmlWebpackPlugin = require('html-webpack-plugin')

module.exports = {
    // ...
    plugins: [
        // ...
        new HtmlWebpackPlugin()
        // ...
    ]
    //...
}
```

3. Executar o build

```bash
npm run build
```

#### Resolvendo problemas de cache

Elimina o cache de navegadores caso as alterações do arquivo gerado no build mude. Não é necessário plugin, somente uma alteração no arquivo `webpack.config.js`

```js
module.exports = {
    // ...
    output: {
        filename: '[name].[contenthash].js',
        path: path.resolve(__dirname, 'dist')
    },
    // ...
    plugins: [
        // ...
        new MiniCssExtractPlugin({
            filename: '[name].[contenthash].css'
        })
        // ...
    ]
    // ...
}
```

Porém para cada atualização no código, o build não irá excluir os arquivos antigos e irá criar novos. Para resolver isso é preciso usar o plugin `CleanWebpackPlugin`. Ele irá apagar arquivos desnecessários na pasta `dist`.

1. Instalar o plugin

```bash
npm install --save-dev clean-webpack-plugin
```

2. Atualizar o arquivo `webpack.config.js`

```js
const { CleanWebpackPlugin } = require('clean-webpack-plugin')

module.exports = {
    // ...
    plugins: [
        // É interessante colocar em primeiro para limpar os arquivos antes de realizar qualquer mudança
        new CleanWebpackPlugin()
        // ...
    ]
    //...
}
```

3. Executar o build

```bash
npm run build
```

## Modes

É a forma que o `webpack` pode rodar, como por exemplo: modo de desenvolvimento ou produção.

### Development

Este modo não é otimizado, ou seja, ele não minifica arquivos.

### Production

Diferente do modo `development`, esse modo minifica arquivos por default. É o modo indicado para fazer deploys.

### Separando ambientes

1. Criar um arquivo `webpack.config.dev.js` para ambiente de desenvolvimento

```js
const path = require('path')

const TerserPlugin = require('terser-webpack-plugin')

module.exports = {
    entry: './src/index.js',
    output: {
        filename: 'dist.js',
        path: path.resolve(__dirname, 'dist')
    },
    mode: 'development',
    plugins: [
        new TerserPlugin()
    ]
}
```

2. Criar um arquivo `webpack.config.prod.js` para ambiente de produção

```js
const path = require('path')

module.exports = {
    entry: './src/index.js',
    output: {
        filename: 'dist.js',
        path: path.resolve(__dirname, 'dist')
    },
    mode: 'production',
}
```

3. Alterar os scripts no `package.json`

```json
"scripts": {
    "build": "webpack",
    "dev": "webpack --config webpack.config.dev.js",
    "prod": "webpack --config webpack.config.prod.js"
},
```

### Criando servidor de desenvolvimento

1. Instalar o servidor de dev do `webpack`

```bash
npm install --save-dev webpack-dev-server
```

2. Alterar o arquivo `webpack.config.dev.js`

```js
const HtmlWebpackPlugin = require('html-webpack-plugin')

module.exports = {
    // ...
    devServer: {
        static: {
            directory: path.join(__dirname, 'dist'),
        },
        port: 3000,
        open: true,
        hot: true,
        historyApiFallback: true,
    },
    // ...
    plugins: [
        // ...
        new HtmlWebpackPlugin({
            filename: 'index.html',
            title: 'Modes'
        })
        // ...
    ]
    // ...
}
```

3. Alterar o script `dev` dentro de `package.json`

```json
"dev": "webpack serve --config webpack.config.dev.js",
```

## Integrações

É possível integrar o `webpack` com diversos pacotes.

### JQuery

Como o `jquery` é uma lib de javascript puro, nenhuma configuração a mais é necessária para realizar o build desse pacote.

### Fontes externas

O `webpack v5` carrega fontes automaticamente.

1. Baixar fontes nos arquivos desejados e adicionar elas em uma pasta `asset`

```
📁 asset
└── 📝 Roboto-Bold.ttf
└── 📝 Roboto-Light.ttf
└── 📝 Roboto-Regular.ttf
```

2. Criar um arquivo css para carregar essas fontes:

```css
@font-face {
    font-family: 'Roboto';
    font-weight: 400;
    src: url('<caminho-para-fonte>/<fonte>.ttf');
}
```

3. Executar o build

```bash
npm run build
```

### Ícones do Font Awesome

1. instalar os pacotes do `font-awesome`

```bash
npm install --save-dev @fortawesome/fontawesome-svg-core @fortawesome/free-brands-svg-icons @fortawesome/free-regular-svg-icons @fortawesome/free-solid-svg-icons
```

2. Adicionar o ícone no arquivo `.js`

```js
import { library, dom } from '@fortawesome/fontawesome-svg-core'
import { faGithub } from '@fortawesome/free-brands-svg-icons'

library.add(faGithub)
dom.watch()
```

3. Adicionar o ícone no arquivo `index.html`

```html
<h1>Github <i class="fa-brands fa-github"></i></h1>
```

### Bootstrap

1. instalar os pacotes do `bootstrap`.

```bash
npm install bootstrap jquery popper.js @popperjs/core
```

2. Adicionar os estilos do `bootstrap` em um arquivo `.scss`

```scss
@import "~bootstrap/scss/bootstrap"
```

3. Importar o bootstrap no arquivo `.js`

```js
import 'bootstrap'
import './styles/bootstrap.css'
```

4. Alterar o `.html` para testar o `bootstrap`

```html
<!-- Classes do bootstrap -->
<div class="alert alert-primary" role="alert">
    Isso é um alerta
</div>
```

5. Adicionar o `sass-loader` no arquivo `webpack.config.js`

6. Executar o build

```bash
npm run build
```

### React

React é um pacote mais complicado de integrar com o `webpack`

1. Instalar as dependências necessárias para o `react`

```bash
npm install react react-dom
```

2. Instalar as dependências do `babel`

```bash
npm install @babel/core @babel/plugin-proposal-class-properties @babel/preset-env @babel/preset-react babel-loader
```

3. Criar um arquivo `.babelrc` na raiz do projeto

```json
{
    "presets": [
        [
            "@babel/preset-env", {
                "modules": false,
                "targets": {
                    "browsers": [
                        "last 2 Chrome versions",
                        "last 2 Firefox versions",
                        "last 2 Safari versions",
                        "last 2 iOS versions",
                        "last 1 Android versions",
                        "last 1 ChromeAndroid versions",
                        "ie 11"
                    ]
                }
            }
        ],
        "@babel/preset-react"
    ],
    "plugins": ["@babel/plugin-proposal-class-properties"]
}
```

4. Alterar o arquivo `webpack.config.js`

```js
const HtmlWebpackPlugin = require('html-webpack-plugin')

module.exports = {
    entry: './src/index.js',
    output: {
        filename: 'dist.js',
        path: path.resolve(__dirname, 'dist')
    },
    devServer: {
        historyApiFallback: true
    }, 
    plugins: [
        new HtmlWebpackPlugin({
            template: path.resolve(__dirname, 'public/index.html'),
            filename: 'index.html'
        })
    ],
    module: {
        rules: [
            {
                test: /\.js$/,
                use: 'babel-loader'
            },
            {
                test: /\.css$/,
                use: [
                    'style-loader', 'css-loader'
                ]
            }
        ]
    },
    mode: 'development'
}
```

5. O arquivo `public/index.html` é o entry point do `react`, então é preciso alterar ele

```html
<body>
    <div id="root"></div>
    <script src="dist.js"></script>
</body>
```

6. Criar o componente `App` em `src/app.js` que é componente principal da aplicação

```js
import React from 'react'

export default function App() {
    return <h1>React App</h1>
}
```

7. Alterar o arquivo `src/index.js`

```js
import React from 'react'
import { createRoot } from 'react-dom/client'

import App from './app'

const root = createRoot(document.getElementById('root'))
root.render(<App />)
```

8. Executar o build

```bash
npm run build
```

### Vue

Assim como o React, o Vue também é um pacote complicado de integrar com o `webpack`

1. Instalar as dependências necessárias para o `vue`

```bash
npm install --save-dev core-js vue vue-router vue-loader vue-template-compiler
```

2. Instalar as dependências do `babel`

```bash
npm install --save-dev @babel/core @babel/preset-env babel-loader autoprefixer clean-webpack-plugin html-webpack-plugin mini-css-extract-plugin
```

3. Criar um arquivo `.babelrc` na raiz do projeto

```json
{
    "presets": [
        [
            "@babel/preset-env",
            {
                "useBuildIns": "usage",
                "corejs": 3
            }
        ]
    ]
}
```

4. Alterar o arquivo `webpack.config.js`

```js
const { VueLoaderPlugin } = require('vue-loader')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const MiniCSSExtractPlugin = require('mini-css-extract-plugin')

module.exports = {
    entry: './src/index.js',
    output: {
        filename: 'dist.js',
        path: path.resolve(__dirname, 'dist')
    },
    devServer: {
        historyApiFallback: true
    }, 
    plugins: [
        new VueLoaderPlugin(),
        new MiniCSSExtractPlugin({}),
        new HtmlWebpackPlugin({
            template: path.resolve(__dirname, 'public/index.html'),
            filename: 'index.html'
        })
    ],
    // Configuração específica do vue
    resolve: {
        alias: {
            'Vue': 'vue/dist/vue.runtime.esm.js'
        },
        extensions: ['.*', '.js', '.vue', '.json']
    },
    module: {   
        rules: [
            {
                test: /\.js$/,
                exclude: /node_modules/,
                use: 'babel-loader'
            },
            {
                test: /\.vue$/,
                use: 'vue-loader'
            },
            {
                test: /\.css$/,
                use: [
                    'style-loader', 'css-loader'
                ]
            }
        ]
    },
    mode: 'development'
}
```

5. O arquivo `public/index.html` é o entry point do `vue`, então é preciso alterar ele

```html
<body>
    <div id="app"></div>
</body>
```

6. Criar o componente `App` em `src/app.vue` que é componente principal da aplicação

```vue
<template>
    <div id="app">
        App Vue
    </div>
</template>
```

7. Alterar o arquivo `src/index.js`

```js
import { createApp } from 'vue'

import App from './app.vue'
import router from './router'

createApp(App).use(router).mount('#app')
```

8. Executar o build

```bash
npm run build
```

### Typescript

1. Instalar as dependências do `typescript`

```bash
npm install --save-dev typescript ts-loader
```

2. Criar um arquivo `tsconfig.json` na raiz do projeto

```json
{
    "compilerOptions": {
        "outDir": "./dist",
        "noImplicitAny": true,
        "module": "es6",
        "target": "es5",
        "jsx": "react",
        "allowJs": true
    }
}
```

3. Atualizar o arquivo `webpack.config.js`

```js
module.exports = {
    entry: './src/index.ts',
    output: {
        filename: 'dist.js',
        path: path.resolve(__dirname, 'dist')
    },
    module: {
        rules: [
            {
                test: /\.tsx?$/,
                use: 'ts-loader',
                exclude: /node_modules/
            }
        ]
    },
    resolve: {
        extensions: ['.tsx', '.ts', '.js']
    },
    mode: 'development'
}
```

4. Executar o build

```bash
npm run build
```

### Express

1. Instalar as dependências do `express`

```bash
npm install express
npm install --save-dev @types/express
```

2. Instalar as dependências do `typescript`

```bash
npm install --save-dev typescript ts-loader
```

3. Criar um arquivo `tsconfig.json` na raiz do projeto

```json
{
    "compilerOptions": {
        "sourceMap": true
    }
}
```

4. Atualizar o arquivo `webpack.config.js`

```js
module.exports = {
    entry: './src/index.ts',
    output: {
        filename: 'dist.js',
        path: path.resolve(__dirname, 'dist')
    },
    target: 'node',
    module: {
        rules: [
            {
                test: /\.tsx?$/,
                use: 'ts-loader',
                exclude: /node_modules/
            }
        ]
    },
    resolve: {
        extensions: ['.tsx', '.ts', '.js']
    },
    mode: 'development'
}
```

5. Criar o arquivo `src/index.ts`

```ts
import * as express from "express";
import { Request, Response } from "express";

const app = express();

const PORT = 3000;

app.get("/", (req: Request, res: Response) => {
  res.send({
    message: "Hello World",
  });
});

app.listen(PORT, () => {
  console.log("Server started at port: " + PORT);
});
```

6. Criar um script `start` em `package.json`

```json
"start": "node dist/dist.js"
```

7. Iniciar servidor

```bash
npm run start
```

## Recursos Avançados do Webpack

### Shimming

É uma forma de *não utilizar variáveis globais de módulos* no código, ex: `$` do `JQuery`. Esse recurso é uma boa prática do `webpack`.

1. Atualizar o arquivo `webpack.config.js`

```js
const webpack = require('webpack')

module.exports = {
    entry: './src/index.js',
    output: {
        filename: 'dist.js',
        path: path.resolve(__dirname, 'dist')
    },
    plugins: [
        // _ será carregado como variável global do 'lodash'
        new webpack.ProvidePlugin({
            _: 'lodash'
        })
    ]
}
```

### Melhorando performance do build

Existem diversos fatores que podem melhorar o build de um projeto

- Inserir um `path` para limitar quais pastas que os `loaders` vão conferir
    ```js
    // ...
    module: {
        rules: [
            // ...
            {
                test: /\.js$/,
                loader: 'babel-loader',

                // Vai usar o babel-loader apeans na pasta `src`
                include: path.resolve(__dirname, 'src')
            }
            // ...
        ]
    },
    // ...
    ```
- Utilizar o mínimo de plugins possível
- Utilizar o servidor do webpack (`webpack-dev-server`), pois compila na memório, não no disco
- Criar um `chunk` em `runtime` dentro de `optimization` (`runtimeChunk`)
    ```js
    module.exports = {
        // ...
        output: {
            filename: '[name].js',
            path: path.resolve(__dirname, 'dist')
        },
        // ...
        plugins: [
            new HtmlWebpackPlugin({
                title: 'Recursos Avançados Webpack'
            })
        ],
        // ...
        optimization: {
            runtimeChunk: true
        }
    }
    ```

### HMR (Hot Module Replacement)

Recurso do `webpack-dev-server` que recarrega as funcionalidades de arquivos alterados sem precisar gerar o build novamente.

```js
module.exports = {
    // ...
    devServer: {
        static: {
            directory: path.join(__dirname, 'dist'),
        },
        historyApiFallback: true,
        hot: true,
        port: 3000,
        open: true,
    },
    // ...
}
```

### Code Splitting

Podemos dividir os arquivos em diferentes funcionalidades, para isso é preciso informar diversos `entries`.

```js
module.exports = {
    entry: {
        index: {
            import: './src/index.js',
            dependOn: 'shared'
        },
        teste: {
            import: './src/teste.js',
            dependOn: 'shared'
        },
        // Informando dependências compartilhadas para evitar duplicação de código em arquivos separados
        shared: 'lodash'
    },
    // ...
}
```

### Analisar bundle

1. Rodar o comando:

```bash
npx webpack --profile --json=bundle.json
```

2. Fazer upload no website [Webpack Chart](https://alexkuz.github.io/webpack-chart/)

### Lazy Load

Carregar componentes apenas quando ele precisa ser utilizado, otimizando assim o carregamente de uma página. Ex: chamar uma função apenas quando ela é requisitada

```js
function createButton() {
    const btn = document.createElement('button')
    btn.innerText = 'Botão'
    
    document.querySelector('body').appendChild(btn)
    
    // A importação do arquivo ocorre após o clique do botão
    btn.onclick = e => import('./lazy').then(module => {
        const lazy = module.default
        lazy()
    })
}

createButton()
```

## Module Federation

É uma funcionalidade do `webpack` para criar múltiplas aplicações em um projeto, com ele é possível desenvolver várias aplicações diferentes que são coordenadas por um único build.

Com ele é possível simular uma arquitetura de `Micro Frontend`

1. Criar aplicações separadas

```
📦 packages
 ┣ 📂 app_1
 ┣ 📂 app_2
 ┗ 📂 app_3

```

2. Configurar o `Module Federation` para cada app

```js
const HtmlWebpackPlugin = require('html-webpack-plugin')
const { ModuleFederationPlugin } = require('webpack').container

module.exports = {
    entry: './src/index.js',
    output: {
        filename: '[name].js',
        path: path.resolve(__dirname, './dist'),
        publicPath: 'http://localhost:9001/'
    },
    devServer: {
        static: {
            directory : path.resolve(__dirname, './dist'),
        },
        devMiddleware: {
            index: false,
        },
        port: 9001,
        open: true,
        historyApiFallback: {
            index: 'index.html'
        }
    },
    resolve: {
        extensions: [".jsx", ".js", ".json"]
    },
    module: {
        rules: [
            {
                test: /\.jsx?$/,
                loader: require.resolve("babel-loader"),
                options: {
                    presets: [
                        require.resolve("@babel/preset-react")
                    ]
                }
            },
            {
                test: /\.css$/,
                use: [
                    'style-loader', 'css-loader'
                ]
            }
        ]
    },
    plugins: [
        new HtmlWebpackPlugin({
            filename: 'index.html',
            template: './public/index.html',
            title: 'App'
        })
    ]
}
```

3. Como boa prática, o `webpack` recomenda criar um arquivo `bootstrap.js` que inicia o app React.

```js
import React from 'react'
import { createRoot } from 'react-dom/client'

import App from './App'

const root = createRoot(document.getElementById('root'))
root.render(<App />)
```

4. Criar um arquivo `index.js` que importa o arquivo `bootstrap.js`

```js
import('./bootstrap')
```

5. Fazer o mesmo procedimento para os demais apps

6. Configurar o `Module Federation`. Nesse cenário, os apps são expostos enquanto um único app consome todos eles

6.1 Para arquivos expostos:

```js
new ModuleFederationPlugin({
    name: 'App1',

    // Esse arquivo que será consumido pelo app consumidor
    filename: 'remoteEntry.js',
    exposes: {
        './App1Page': './src/component.js'
    }
})
```

6.2 Para o app consumidor:

```js
new ModuleFederationPlugin({
    name: 'App',
    // Consumindo arquivos expostos
    remotes: {
        App1: 'App1@http://localhost:9002/remoteEntry.js',
        App2: 'App2@http://localhost:9003/remoteEntry.js',
        // ...
    }
})
```

7. Atualizar os componentes do app consumidor

```js
const App1Page = React.lazy(() => import("App1/App1Page"))
const App2Page = React.lazy(() => import("App2/App2Page"))
// ...
```
# Webpack

Repositório de estudos do `Webpack` para aplicações javascript.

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
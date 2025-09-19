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

Recurso que permite o `webpack` processar diversos tipos de arquivos, além de `.js`. `Loaders` diferentes precisam ser instalados como dependências. Geralmente os `loaders` são dependências de desenvolvimento

## Plugins

Funcionalidades que podem ser adicionados nos projetos, como pro exemplo: minificador de arquivos javascript. Plugins diferentes precisam ser insatalados como dependências.

## Modes

É a forma que o `webpack` pode rodar, como por exemplo: modo de desenvolvimento ou produção.

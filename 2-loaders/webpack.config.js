const path = require('path')

module.exports = {
    entry: './src/index.js',
    output: {
        filename: 'dist.js',
        path: path.resolve(__dirname, 'dist')
    },
    mode: 'development',
    module: {
        rules: [
            {
                // Regra para buscar arquivos .css
                test: /\.css$/,
                use: [
                    'style-loader', 'css-loader'
                ]
            }, 
            {
                // Regra para buscar arquivos .scss
                test: /\.scss$/,
                use: [
                    'style-loader', 'css-loader', 'sass-loader'
                ]
            }, 
            {
                // Regra para buscar arquivos de imagens
                test: /\.(png|jpg|jpeg)$/,
                use: [
                    'file-loader'
                ]
            },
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
            },
            {
                // Regra para buscar arquivos .html
                test: /\.html$/,
                use: 'html-loader'
            },
            {
                // Regra para buscar arquivos .txt
                test: /\.txt$/,
                use: 'raw-loader'
            }
        ]
    }
}
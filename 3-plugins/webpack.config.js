const path = require('path')
const webpack = require('webpack')

const MiniCSSExtractPlugin = require('mini-css-extract-plugin')
const TerserPlugin = require('terser-webpack-plugin')
const DotenvPlugin = require('dotenv-webpack')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const { CleanWebpackPlugin } = require('clean-webpack-plugin')

module.exports = {
    entry: './src/index.js',
    output: {
        filename: '[name].[contenthash].js',
        path: path.resolve(__dirname, 'dist')
    },
    mode: 'development',
    optimization: {
        minimize: true,
        minimizer: [new TerserPlugin()]
    },
    module: {
        rules: [
            {
                // Regra para buscar arquivos .html
                test: /\.css$/,
                use: [
                    MiniCSSExtractPlugin.loader, 'css-loader'
                ]
            }
        ]
    },
    plugins: [
        new CleanWebpackPlugin(),
        new MiniCSSExtractPlugin({
            // Arquivo que vai ser gerado no build
            filename: '[name].[contenthash].css'
        }),
        new webpack.DefinePlugin({
            // Definindo constantes globais
            VERSION: JSON.stringify('1.0.2'),
            PORT: JSON.stringify('3000')
        }),
        new DotenvPlugin(),
        new HtmlWebpackPlugin()
    ]
}
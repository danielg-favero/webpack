const path = require('path')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const { ModuleFederationPlugin } = require('webpack').container

module.exports = {
    entry: './src/index.js',
    output: {
        filename: '[name].js',
        path: path.resolve(__dirname, './dist'),
        publicPath: 'http://localhost:9002/'
    },
    devServer: {
        static: {
            directory : path.resolve(__dirname, './dist'),
        },
        devMiddleware: {
            index: false,
        },
        port: 9002,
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
            title: 'Home'
        }),
        new ModuleFederationPlugin({
            name: 'HomeApp',
            // Esse arquivo que será consumido pelo app consumidor
            filename: 'remoteEntry.js',
            exposes: {
                './HomePage': './src/home'
            }
        })
    ],
    mode: 'development'
}
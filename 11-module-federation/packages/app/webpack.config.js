const path = require('path')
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
        }),
        new ModuleFederationPlugin({
            name: 'App',
            // Consumindo arquivos expostos
            remotes: {
                HomeApp: 'HomeApp@http://localhost:9002/remoteEntry.js',
                ContactApp: 'ContactApp@http://localhost:9003/remoteEntry.js',
            }
        })
    ],
    mode: 'development' 
}
// Testando MiniCSSExtractPlugin
import Heading from './components/heading'

const h1 = new Heading()
h1.create('Página inicial')

// Testando DefinePlugin
console.log({ VERSION })
console.log({ PORT })

// Testando DotenvPlugin
console.log({ env: process.env.API_KEY })
// Testando CSS Loader
import Button from './components/button'

const button = new Button()
button.create('Botão')

// Testando File Loader
import Image from './components/image'
import Cat from './img/cat.jpg'

const img = new Image()
img.create(Cat)

// Testando SASS Loader
import Input from './components/input'

const input = new Input()
input.create()

// Testando o babel-loader
const obj = { a: 1, b: 2, c: 3 }
let { a, b, ...rest } = obj
console.log(a, b, rest)

// Testando o HTML Loader
import Warning from './templates/warning.html'
import './templates/warning.css'

const body = document.querySelector('body')
body.innerHTML += Warning

// Testando Raw Loader
import phrase from './files/phrase.txt'
console.log(phrase)

// Testando JSON Loader
import user from './files/user.json'
console.log({ user })
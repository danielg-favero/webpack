// Testando integração de fontes
import './styles/fonts.css'

// Testando integração com o JQuery
import $ from 'jquery'

const body = $('body')
const p = $('<p></p>').text("Inserindo texto com JQuery").css("color", "red")

body.append(p)

// Testando ícones do Font Awesome
import { library, dom } from '@fortawesome/fontawesome-svg-core'
import { faGithub } from '@fortawesome/free-brands-svg-icons'

library.add(faGithub)
dom.watch()

// Testando o bootstrap
import 'bootstrap'
import './styles/bootstrap.scss'
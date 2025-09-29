// Testando o Shimming
console.log(_.difference([1, 2, 3], [4, 5]))

// Testando HMR
import print from './print'

if (module.hot) {
    module.hot.accept('./print.js', function() {
        console.log('O módulo de print foi atualizado')
        print()
    })
}

// Testando Lazy Load
function createButton() {
    const btn = document.createElement('button')
    btn.innerText = 'Botão'
    
    document.querySelector('body').appendChild(btn)
    
    btn.onclick = e => import('./lazy').then(module => {
        const lazy = module.default
        
        lazy()
    })
}

createButton()
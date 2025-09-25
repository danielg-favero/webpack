import './input.scss'

class Input {
    create() {
        const input = document.createElement('input')

        input.placeholder = 'placeholder'
        input.classList.add('ui-input')

        document.querySelector('body').appendChild(input)
    }
}

export default Input
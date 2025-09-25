
import './button.css'

class Button {
    create(label) {
        const button = document.createElement('button')

        button.innerHTML = label
        button.classList.add('ui-button')

        document.querySelector('body').appendChild(button)
    }
}

export default Button
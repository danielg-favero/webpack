class Image {
    create(src) {
        const img = document.createElement('img')

        img.src = src
        img.width = 200

        document.querySelector('body').appendChild(img)
    }
}

export default Image
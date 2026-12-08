function expand(img) {
    let overlay = document.getElementById('img-click')
    let expanded = document.getElementById('expanded')

    expanded.src = img.src

    overlay.style.display = 'flex'
    overlay.style.position = 'fixed'
    overlay.style.inset = '0'
    overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.8)'
    overlay.style.backdropFilter = 'blur(5px)'
    overlay.style.justifyContent = 'center'
    overlay.style.alignItems = 'center'

    expanded.style.maxWidth = '90%'
    expanded.style.maxHeight = '90%'
}

function closeImg() {
    document.getElementById('img-click').style.display = 'none'
}
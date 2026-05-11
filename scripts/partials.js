
document.addEventListener("DOMContentLoaded", () => {
    const partialHolders = document.querySelectorAll("[data-partial]")

    partialHolders.forEach(element => {
        const file = element.getAttribute("data-partial")

        fetch(file)
            .then(res => res.text())
            .then(html => {
                element.innerHTML = html
                if (file.includes('footer')) {
                    const yr = element.querySelector('#footerCurrentYear')
                    if (yr) yr.textContent = new Date().getFullYear()
                }
            })
            .catch(err => console.error("Error loading partial:", file, err))
    })
})




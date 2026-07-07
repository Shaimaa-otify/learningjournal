async function loadArticle() {
    const params = new URLSearchParams(window.location.search)
    const id = parseInt(params.get('id'), 10)
    const container = document.getElementById('article-content')

    if (!id) {
        container.innerHTML = '<p>No article specified.</p>'
        return
    }

    try {
        const res = await fetch('scripts/data.json')
        if (!res.ok) throw new Error(res.status + ' ' + res.statusText)
        const data = await res.json()

        const article = data.find(a => a.id === id)

        if (!article) {
            container.innerHTML = '<p>Article not found.</p>'
            return
        }

        document.title = article.title + ' — My Learning Journal'

        container.innerHTML = `
            <p class="main-article-date">${article.date}</p>
            <h1 class="main-article-title">${article.title}</h1>
            <p class="main-article-description">${article.description}</p>
            <img class="main-article-img" src="${article.image}" alt="${article.title}">
            <p class="main-article-content">${article.content}</p>
        `
    } catch (err) {
        console.error('Error loading article:', err)
        container.innerHTML = '<p>Failed to load article.</p>'
    }
}

loadArticle()

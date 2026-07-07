
const btn = document.getElementById('view-more-btn');

const renderPosts = (selector, items) => {
    const container = document.querySelector(selector);
    if (!container) return;
    container.innerHTML = items.map(article => `
        <button class="grid-item">
            <a href="article.html?id=${article.id}" class="article-link">
            <img class="grid-img" src="${article.image}" alt="${article.title}">
            <p class="grid-date">${article.date}</p>
            <p class="grid-title">${article.title}</p>
            <p class="grid-description">${article.description}</p>
            </a>
        </button>
    `).join('')
}

// async function to load posts data and render accordingly using a try-catch block
async function loadPosts(){
    try {
        // fetch data.json
        const res = await fetch('scripts/data.json')
        if(!res.ok) throw new Error(res.status + ' ' + res.statusText)
        const data = await res.json()
        
        // render latest posts- last 3 in the array
        renderPosts('.latest-posts', data.slice(-3))

    
        const allSelector = '#all-posts' // remove this after testing
        
        //create mobile query for small screens
        const mobileQuery = window.matchMedia('(max-width: 480px)')
        // function to update all posts based on viewport size
        const updateAllPosts = (e) => {
            const isMobile = e ? e.matches : mobileQuery.matches
            const container = document.querySelector(allSelector)
            if(!container) return

            // render initial items based on viewport size
            const initialItems = isMobile ? data.slice(0,3) : data
            renderPosts(allSelector, initialItems)
            // show or hide button based on viewport and data length
            if(btn){
                const showButton = isMobile && data.length > 3
                btn.style.display = showButton ? '' : 'none'
                if(!showButton){
                    btn.dataset.expanded = 'false'
                    btn.textContent = 'View More'
                } 
            }
        }

        // Helpers to avoid repetition and attach toggle once
        const showAll = () => {
            renderPosts(allSelector, data);
            if (btn) {
                btn.textContent = 'Show Less'
                btn.dataset.expanded = 'true'
            }
        }
        const showCollapsed = () => {
            renderPosts(allSelector, data.slice(0,3))
            if (btn) {
                btn.textContent = 'View More'
                btn.dataset.expanded = 'false'
            }
        }

        if(btn) {
            const toggleView = () => {
                const expanded = btn.dataset.expanded === 'true'
                if(!expanded) showAll()
                else showCollapsed()
            }

            btn.addEventListener('click', toggleView)
            // start hidden until updateAllPosts decides
            btn.style.display = 'none'
        }

        // Initial render and listen for viewport changes
        updateAllPosts()
        mobileQuery.addEventListener('change', updateAllPosts)
         
    } catch (err) {
        console.error('Error loading posts:', err)
    }   
}

// call the async function to load posts
loadPosts();
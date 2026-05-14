let productsCache = [];

window.onload = () => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    id ? showDetail(id) : loadHome();
};

async function loadHome() {
    const grid = document.getElementById('product-grid');
    const sortBar = document.getElementById('sort-section');
    
    document.getElementById('home-view').style.display = 'block';
    document.getElementById('detail-view').style.display = 'none';
    
    
    if(sortBar) sortBar.style.display = 'flex';

    grid.innerHTML = `<h2 style="grid-column:1/-1; text-align:center; padding:100px; color:#94a3b8;">Refining Collection...</h2>`;

    try {
        const res = await fetch('https://dummyjson.com/products');
        const data = await res.json();
        productsCache = data.products;
        render(productsCache);
    } catch (e) {
        grid.innerHTML = "<h2>Store unavailable.</h2>";
    }
}

function render(list) {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = "";
    list.forEach((p, i) => {
        const card = document.createElement('div');
        card.className = 'p-card fade-in';
        card.style.animationDelay = `${i * 0.05}s`;
        card.onclick = () => {
            window.history.pushState({}, '', `?id=${p.id}`);
            showDetail(p.id);
        };
        card.innerHTML = `
            <img src="${p.thumbnail}">
            <div class="p-data">
                <p class="p-price">$${p.price.toLocaleString()}</p>
                <p class="p-name">${p.title}</p>
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="color:var(--p-accent); font-weight:800; font-size:12px;">PREMIUM</span>
                    <span style="color:#94a3b8; font-size:12px;">⭐ ${p.rating}</span>
                </div>
            </div>`;
        grid.appendChild(card);
    });
}

async function showDetail(id) {
    const home = document.getElementById('home-view');
    const detail = document.getElementById('detail-view');
    const content = document.getElementById('detail-content');
    const sortBar = document.getElementById('sort-section');

    home.style.display = 'none';
    detail.style.display = 'block';
    
    
    if(sortBar) sortBar.style.display = 'none';

    content.innerHTML = `<h2 class="fade-in" style="text-align:center; padding:100px;">Unveiling...</h2>`;

    try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        if(!res.ok) throw new Error();
        const p = await res.json();

        content.innerHTML = `
            <div class="detail-container">
                <div class="detail-img-box fade-in">
                    <img src="${p.thumbnail}">
                </div>
                <div class="detail-info fade-in" style="animation-delay: 0.2s">
                    <span class="back-link" onclick="goHome()">← BACK TO COLLECTION</span>
                    <h1 style="font-size:48px; margin:0;">${p.title}</h1>
                    <span class="v-price-tag">$${p.price.toLocaleString()}</span>
                    <p style="line-height:1.8; color:#64748b; margin:30px 0;">${p.description}</p>
                    <div style="background:#f1f5f9; padding:20px; border-radius:15px; margin-bottom:30px;">
                        <p style="margin:5px 0;"><b>Rating:</b> ⭐ ${p.rating}</p>
                        <p style="margin:5px 0;"><b>Stock:</b> ${p.stock} units left</p>
                    </div>
                    <button class="btn-action buy-primary">SECURE PURCHASE</button>
                    <button class="btn-action" style="background:white; border:2px solid #0f172a;">CHAT WITH CONCIERGE</button>
                </div>
            </div>`;
    } catch (e) {
        content.innerHTML = `<div style="text-align:center; padding:100px;"><h2>Product not found.</h2><button onclick="goHome()">Go Back</button></div>`;
    }
}

function sortProducts(type) {
    let sorted = [...productsCache];
    type === 'low' ? sorted.sort((a,b) => a.price - b.price) : sorted.sort((a,b) => b.price - a.price);
    render(sorted);
}

function goHome() {
    window.history.pushState({}, '', window.location.pathname);
    loadHome();
}
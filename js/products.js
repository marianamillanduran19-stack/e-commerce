// Sample products data
const products = [
    {
        id: 1,
        name: 'Laptop Gaming Pro',
        category: 'electronica',
        price: 1299.99,
        image: 'https://via.placeholder.com/300x300/2563eb/ffffff?text=Laptop',
        description: 'Laptop de alto rendimiento para gaming',
        stock: 15
    },
    {
        id: 2,
        name: 'Smartphone Ultra',
        category: 'electronica',
        price: 899.99,
        image: 'https://via.placeholder.com/300x300/10b981/ffffff?text=Smartphone',
        description: 'Smartphone con cámara de última generación',
        stock: 25
    },
    {
        id: 3,
        name: 'Camiseta Premium',
        category: 'ropa',
        price: 29.99,
        image: 'https://via.placeholder.com/300x300/f59e0b/ffffff?text=Camiseta',
        description: 'Camiseta de algodón 100% premium',
        stock: 50
    },
    {
        id: 4,
        name: 'Jeans Clásicos',
        category: 'ropa',
        price: 59.99,
        image: 'https://via.placeholder.com/300x300/8b5cf6/ffffff?text=Jeans',
        description: 'Jeans de corte clásico y cómodo',
        stock: 30
    },
    {
        id: 5,
        name: 'Lámpara LED Moderna',
        category: 'hogar',
        price: 79.99,
        image: 'https://via.placeholder.com/300x300/ef4444/ffffff?text=Lampara',
        description: 'Lámpara LED con control remoto',
        stock: 20
    },
    {
        id: 6,
        name: 'Cojines Decorativos',
        category: 'hogar',
        price: 24.99,
        image: 'https://via.placeholder.com/300x300/06b6d4/ffffff?text=Cojines',
        description: 'Set de 2 cojines decorativos',
        stock: 40
    },
    {
        id: 7,
        name: 'Libro: Programación Web',
        category: 'libros',
        price: 39.99,
        image: 'https://via.placeholder.com/300x300/ec4899/ffffff?text=Libro',
        description: 'Guía completa de desarrollo web',
        stock: 35
    },
    {
        id: 8,
        name: 'Novela Bestseller',
        category: 'libros',
        price: 19.99,
        image: 'https://via.placeholder.com/300x300/14b8a6/ffffff?text=Novela',
        description: 'La novela más vendida del año',
        stock: 60
    }
];

let filteredProducts = [...products];

// Load products on page load
document.addEventListener('DOMContentLoaded', () => {
    displayProducts(products);
});

// Display products
function displayProducts(productsToDisplay) {
    const productsGrid = document.getElementById('productsGrid');
    
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    productsToDisplay.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-stock">Stock: ${product.stock} unidades</div>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus"></i> Agregar
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Filter products by category
function filterProducts() {
    const categoryFilter = document.getElementById('categoryFilter').value;
    
    if (categoryFilter === '') {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(product => product.category === categoryFilter);
    }
    
    displayProducts(filteredProducts);
}

// Sort products
function sortProducts() {
    const sortFilter = document.getElementById('sortFilter').value;
    
    switch(sortFilter) {
        case 'price-asc':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        default:
            filteredProducts = [...products];
    }
    
    displayProducts(filteredProducts);
}

// Search products
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const searchResults = products.filter(product => 
                product.name.toLowerCase().includes(searchTerm) ||
                product.description.toLowerCase().includes(searchTerm)
            );
            displayProducts(searchResults);
        });
    }
});

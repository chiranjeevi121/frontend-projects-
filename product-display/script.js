document.addEventListener('DOMContentLoaded', () => {
    // 1. Product Data (Simulated from an API/Database)
    const products = [
        { id: 1, name: "Wireless Bluetooth Headphones", category: "Electronics", price: 79.99, image: "https://via.placeholder.com/300x200/FF5733/FFFFFF?text=Headphones", description: "Immersive sound, comfortable fit, and long-lasting battery for your daily audio needs." },
        { id: 2, name: "Ergonomic Office Chair", category: "Furniture", price: 299.00, image: "https://via.placeholder.com/300x200/33C1FF/FFFFFF?text=OfficeChair", description: "Designed for ultimate comfort and support during long working hours. Adjustable features for personalized ergonomics." },
        { id: 3, name: "Smart LED Desk Lamp", category: "Electronics", price: 45.50, image: "https://via.placeholder.com/300x200/33FF57/FFFFFF?text=DeskLamp", description: "Control brightness and color temperature with your smartphone. Perfect for reading or working." },
        { id: 4, name: "Vintage Leather Wallet", category: "Accessories", price: 35.00, image: "https://via.placeholder.com/300x200/8A2BE2/FFFFFF?text=Wallet", description: "Handcrafted from genuine leather, durable and stylish. Multiple compartments for cards and cash." },
        { id: 5, name: "Portable Espresso Maker", category: "Kitchen", price: 89.99, image: "https://via.placeholder.com/300x200/FFBD33/FFFFFF?text=EspressoMaker", description: "Enjoy a rich, authentic espresso anywhere with this compact and easy-to-use device." },
        { id: 6, name: "Yoga Mat Pro", category: "Fitness", price: 25.00, image: "https://via.placeholder.com/300x200/3366FF/FFFFFF?text=YogaMat", description: "High-density, non-slip mat for yoga, Pilates, and floor exercises. Includes carrying strap." },
        { id: 7, name: "Noise-Cancelling Earbuds", category: "Electronics", price: 120.00, image: "https://via.placeholder.com/300x200/FF33CC/FFFFFF?text=Earbuds", description: "Compact and powerful, perfect for commuting or focused work. Exceptional audio clarity." },
        { id: 8, name: "Oak Wood Dining Table", category: "Furniture", price: 650.00, image: "https://via.placeholder.com/300x200/33FF99/FFFFFF?text=DiningTable", description: "Solid oak construction, seats up to 6 people comfortably. A timeless addition to your home." }
    ];

    // 2. Get DOM Elements
    const productGrid = document.getElementById('productGrid');
    const categoryFilter = document.getElementById('categoryFilter');
    const productModal = document.getElementById('productModal');
    const closeModalButton = document.querySelector('.close-button');
    const modalProductName = document.getElementById('modalProductName');
    const modalProductImage = document.getElementById('modalProductImage');
    const modalProductDescription = document.getElementById('modalProductDescription');
    const modalProductPrice = document.getElementById('modalProductPrice');

    // 3. Populate Category Filter Options
    function populateFilterOptions() {
        const categories = [...new Set(products.map(product => product.category))]; // Get unique categories
        categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = category;
            categoryFilter.appendChild(option);
        });
    }

    // 4. Render Product Cards
    function renderProductCards(filteredProducts) {
        productGrid.innerHTML = ''; // Clear existing cards

        if (filteredProducts.length === 0) {
            productGrid.innerHTML = '<p class="no-results">No products found for this category.</p>';
            return;
        }

        filteredProducts.forEach(product => {
            const productCard = document.createElement('div');
            productCard.classList.add('product-card');

            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h2>${product.name}</h2>
                    <p>${product.description.substring(0, 70)}...</p>
                    <p class="product-price">$${product.price.toFixed(2)}</p>
                    <button class="quick-view-btn" data-id="${product.id}">Quick View</button>
                </div>
            `;
            productGrid.appendChild(productCard);
        });
    }

    // 5. Filter Products based on selection
    function filterProducts() {
        const selectedCategory = categoryFilter.value;
        let filtered = products;
        if (selectedCategory !== 'all') {
            filtered = products.filter(product => product.category === selectedCategory);
        }
        renderProductCards(filtered);
    }

    // 6. Handle Quick View Modal
    function openProductModal(productId) {
        const product = products.find(p => p.id === productId);
        if (product) {
            modalProductName.textContent = product.name;
            modalProductImage.src = product.image;
            modalProductImage.alt = product.name;
            modalProductDescription.textContent = product.description;
            modalProductPrice.textContent = `$${product.price.toFixed(2)}`;
            productModal.style.display = 'flex'; // Use flex to center content
        }
    }

    function closeProductModal() {
        productModal.style.display = 'none';
    }

    // --- Event Listeners ---

    // Filter change event
    categoryFilter.addEventListener('change', filterProducts);

    // Quick View button click (delegation for dynamically added buttons)
    productGrid.addEventListener('click', (event) => {
        if (event.target.classList.contains('quick-view-btn')) {
            const productId = parseInt(event.target.dataset.id);
            openProductModal(productId);
        }
    });

    // Close modal button click
    closeModalButton.addEventListener('click', closeProductModal);

    // Close modal if user clicks outside of it
    window.addEventListener('click', (event) => {
        if (event.target === productModal) {
            closeProductModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && productModal.style.display === 'flex') {
            closeProductModal();
        }
    });


    // --- Initial Load ---
    populateFilterOptions();
    renderProductCards(products); // Render all products on initial load
});
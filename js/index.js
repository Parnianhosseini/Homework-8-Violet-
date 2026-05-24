const products = [
    {   id: 1,
        name: "Silver Earrings",
        price: 500,
        description: "Beautiful silver earrings perfect for daily wear.",
        image: "./earrings-2.jpg",
        category: "earrings"
    },
    {
        id: 2,
        name: "Gold Earrings",
        price: 700,
        description: "Elegant gold earrings with sparkling design.",
        image: "./earrings-9.jpg",
        category: "earrings"
    },
    {
        id: 3,
        name: "Gold Earrings",
        price: 600,
        description: "Bold gold-toned door knocker earrings with crystal accents.",
        image: "./earrings-11.jpg",
        category: "earrings"
    },
    {
        id: 4,
        name: "Diamond Earrings",
        price: 1000,
        description: "Diamond long-drop tassel earrings with crystal cluster.",
        image: "./earrings-10.jpg",
        category: "earrings"
    },
    {
        id: 5,
        name: "Ruby Necklace",
        price: 800,
        description: "Luxury ruby necklace for special occasions.",
        image: "./necklace-4.jpg",
        category: "necklace"
    },
    {
        id: 6,
        name: "Emerland Necklace",
        price: 600,
        description: "Premium emerland necklace with unique design.",
        image: "./necklace-6.jpg",
        category: "necklace"
    },
    {
        id: 7,
        name: "Diamond Necklace",
        price: 1500,
        description: "Beautiful diamond necklace with elegant chain.",
        image: "./necklace-9.jpg",
        category: "necklace"
    },
    {
        id: 8,
        name: "Ruby Necklace",
        price: 550,
        description: "Stunning ruby necklace for glamorous look.",
        image: "./necklace-12.jpg",
        category: "necklace"
    },
    {
        id: 9,
        name: "Gold Bracelet",
        price: 600,
        description: "Classic gold necklace timeless beauty.",
        image: "./bracelet-1.jpg",
        category: "bracelet"
    },
    {
        id: 10,
        name: "Gold Bracelet",
        price: 1200,
        description: "Exquisite gold bracelet luxury piece.",
        image: "./bracelet-2.jpg",
        category: "bracelet"
    },
    {
        id: 11,
        name: "Silver Bracelet",
        price: 550,
        description: "Beautiful silver bracelet with perfect designing.",
        image: "./bracelet-8.jpg",
        category: "necklace"
    },
    {
        id: 12, 
        name: "Pearl Bracelet",
        price: 500,
        description: "Stunning pearl bracelet, shine forever.",
        image: "./bracelet-13.jpg",
        category: "bracelet"
    },
    {
        id: 13,
        name: "Silver Brooch",
        price: 700,
        description: "Elegant silver brooch perfect for any occasion.",
        image: "./brooch-2.jpg",
        category: "brooch"
    },
    {
        id: 14,
        name: "Gold Brooch",
        price: 750,
        description: "Beautiful gold brooch with a shining design.",
        image: "./brooch-12.jpg",
        category: "brooch"
    },
    {
        id: 15,
        name: "Gold Brooch",
        price: 650,
        description: "Natural gold brooch for good luck.",
        image: "./brooch-7.jpg",
        category: "brooch"
    },
    {
        id: 16,
        name: "Gold Brooch",
        price: 600,
        description: "Elegant gold brooch vintage design.",
        image: "./brooch-13.jpg",
        category: "brooch"
    },
    {
        id: 17,
        name: "Silver Ring",
        price: 550,
        description: "Beautiful silver ring with floral pattern.",
        image: "./ring-5.jpg",
        category: "ring"
    },
    {
        id: 18,
        name: "Diamond Ring",
        price: 1000,
        description: "Luxury diamond ring brilliant shine.",
        image: "./ring-1.jpg",
        category: "ring"
    },
    {
        id: 19,
        name: "Silver Ring",
        price: 500,
        description: "Elegant silver ring minimalist design.",
        image: "./ring-14.jpg",
        category: "ring"
    },
    {
        id: 20,
        name: "Sapphire Ring",
        price: 850,
        description: "Beautiful sapphire ring deep blue color.",
        image: "./ring-6.jpg",
        category: "ring"
    }
];


let cart = [];

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    updateCartCount();
    renderCartItems();
    alert(`${product.name} added to cart!`);
    saveCartToLocalStorage();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCartItems();
    saveCartToLocalStorage();
}

function updateQuantity(productId, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }
    
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        updateCartCount();
        renderCartItems();
        saveCartToLocalStorage();
    }
}

function calculateTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function updateCartCount() {
    const cartCount = cart.reduce((count, item) => count + item.quantity, 0);
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
        cartCountElement.style.display = cartCount > 0 ? 'inline-block' : 'none';
    }
}

function saveCartToLocalStorage() {
    localStorage.setItem('violetCart', JSON.stringify(cart));
}

function loadCartFromLocalStorage() {
    const savedCart = localStorage.getItem('violetCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
        renderCartItems();
    }
}


function displayProducts() {
    const shopContainer = document.getElementById('products-container');
    if (!shopContainer) {
        console.error("products-container not found!");
        return;
    }
    
    shopContainer.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'col-12 col-sm-6 col-md-4 col-lg-3 mb-4';
        
        productCard.innerHTML = `
            <div class="card h-100 shadow-sm">
                <img src="${product.image}" class="card-img-top" alt="${product.name}" style="height: 200px; object-fit: cover;">
                <div class="card-body text-center">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text text-muted small">${product.description.substring(0, 50)}...</p>
                    <p class="h5 text-dark">$${product.price.toFixed(2)}</p>
                    <button class="btn btn-outline-dark add-to-cart-btn mt-2" data-id="${product.id}">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                </div>
            </div>
        `;
        
        shopContainer.appendChild(productCard);
    });
    
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(btn.getAttribute('data-id'));
            addToCart(productId);
        });
    });
}


function renderCartItems() {
    const cartContainer = document.getElementById('cart-items-container');
    const cartTotalElement = document.getElementById('cart-total');
    const emptyCartMessage = document.getElementById('empty-cart-message');
    const cartSummary = document.getElementById('cart-summary');
    
    if (!cartContainer) return;
    
    if (cart.length === 0) {
        if (emptyCartMessage) emptyCartMessage.style.display = 'block';
        if (cartSummary) cartSummary.style.display = 'none';
        cartContainer.innerHTML = '';
        return;
    }
    
    if (emptyCartMessage) emptyCartMessage.style.display = 'none';
    if (cartSummary) cartSummary.style.display = 'block';
    
    cartContainer.innerHTML = '';
    
    cart.forEach(item => {
        const cartRow = document.createElement('div');
        cartRow.className = 'row align-items-center border-bottom py-3';
        
        cartRow.innerHTML = `
            <div class="col-3 col-md-2">
                <img src="${item.image}" class="img-fluid rounded" style="width: 60px; height: 60px; object-fit: cover;">
            </div>
            <div class="col-4 col-md-4">
                <h6 class="mb-0">${item.name}</h6>
                <small>$${item.price.toFixed(2)}</small>
            </div>
            <div class="col-3 col-md-3">
                <div class="input-group input-group-sm">
                    <button class="btn btn-outline-dark decrement-qty" type="button">-</button>
                    <input type="number" class="form-control text-center qty-input" value="${item.quantity}" min="1" style="max-width: 50px;">
                    <button class="btn btn-outline-dark increment-qty" type="button">+</button>
                </div>
            </div>
            <div class="col-1 col-md-2 text-center">
                <span class="fw-bold">$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
            <div class="col-1 col-md-1 text-center">
                <button class="btn btn-sm btn-dark remove-item">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        `;
        
        cartContainer.appendChild(cartRow);
        
        cartRow.querySelector('.decrement-qty').addEventListener('click', () => {
            updateQuantity(item.id, item.quantity - 1);
        });
        
        cartRow.querySelector('.increment-qty').addEventListener('click', () => {
            updateQuantity(item.id, item.quantity + 1);
        });
        
        cartRow.querySelector('.qty-input').addEventListener('change', (e) => {
            let newQty = parseInt(e.target.value);
            if (isNaN(newQty)) newQty = 1;
            updateQuantity(item.id, newQty);
        });
        
        cartRow.querySelector('.remove-item').addEventListener('click', () => {
            removeFromCart(item.id);
        });
    });
    
    if (cartTotalElement) {
        cartTotalElement.textContent = calculateTotal().toFixed(2);
    }
}


function setupCartToggle() {
    const viewCartBtn = document.getElementById('view-cart-btn');
    const cartSection = document.getElementById('cart-section');
    const closeCartBtn = document.getElementById('close-cart');
    
    if (viewCartBtn && cartSection) {
        viewCartBtn.addEventListener('click', () => {
            cartSection.style.display = 'block';
            cartSection.scrollIntoView({ behavior: 'smooth' });
            renderCartItems();
        });
    }
    
    if (closeCartBtn && cartSection) {
        closeCartBtn.addEventListener('click', () => {
            cartSection.style.display = 'none';
        });
    }
}


document.addEventListener('DOMContentLoaded', () => {
    console.log("✅ JavaScript loaded successfully!");
    console.log("Products count:", products.length);
    
    loadCartFromLocalStorage();
    displayProducts();
    setupCartToggle();
    setupContactForm();
    
    console.log("✅ Ready to shop!");
});



function setupContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;
    
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const subjectInput = document.getElementById('contact-subject');
    const messageInput = document.getElementById('contact-message');
    
    
    if (nameInput) {
        nameInput.addEventListener('input', () => validateContactName());
        nameInput.addEventListener('blur', () => validateContactName());
    }
    if (emailInput) {
        emailInput.addEventListener('input', () => validateContactEmail());
        emailInput.addEventListener('blur', () => validateContactEmail());
    }
    if (subjectInput) {
        subjectInput.addEventListener('input', () => validateContactSubject());
        subjectInput.addEventListener('blur', () => validateContactSubject());
    }
    if (messageInput) {
        messageInput.addEventListener('input', () => validateContactMessage());
        messageInput.addEventListener('blur', () => validateContactMessage());
    }
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const isNameValid = validateContactName();
        const isEmailValid = validateContactEmail();
        const isSubjectValid = validateContactSubject();
        const isMessageValid = validateContactMessage();
        
        if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
            alert('✅ Thank you for your message! We will get back to you soon.');
            contactForm.reset();
            
            // Reset validation styles
            [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
                if (input) {
                    input.classList.remove('is-valid', 'is-invalid');
                }
            });
        } else {
            alert('❌ Please fix the errors in the form before sending.');
        }
    });
}

function validateContactName() {
    const nameInput = document.getElementById('contact-name');
    const nameError = document.getElementById('contact-name-error');
    if (!nameInput || !nameError) return true;
    
    const name = nameInput.value.trim();
    if (name === '') {
        nameError.textContent = 'Full name is required';
        nameInput.classList.add('is-invalid');
        nameInput.classList.remove('is-valid');
        return false;
    }
    if (name.length < 2) {
        nameError.textContent = 'Name must be at least 2 characters';
        nameInput.classList.add('is-invalid');
        nameInput.classList.remove('is-valid');
        return false;
    }
    nameError.textContent = '';
    nameInput.classList.remove('is-invalid');
    nameInput.classList.add('is-valid');
    return true;
}

function validateContactEmail() {
    const emailInput = document.getElementById('contact-email');
    const emailError = document.getElementById('contact-email-error');
    if (!emailInput || !emailError) return true;
    
    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (email === '') {
        emailError.textContent = 'Email address is required';
        emailInput.classList.add('is-invalid');
        emailInput.classList.remove('is-valid');
        return false;
    }
    if (!emailRegex.test(email)) {
        emailError.textContent = 'Please enter a valid email address';
        emailInput.classList.add('is-invalid');
        emailInput.classList.remove('is-valid');
        return false;
    }
    emailError.textContent = '';
    emailInput.classList.remove('is-invalid');
    emailInput.classList.add('is-valid');
    return true;
}

function validateContactSubject() {
    const subjectInput = document.getElementById('contact-subject');
    const subjectError = document.getElementById('contact-subject-error');
    if (!subjectInput || !subjectError) return true;
    
    const subject = subjectInput.value.trim();
    if (subject === '') {
        subjectError.textContent = 'Subject is required';
        subjectInput.classList.add('is-invalid');
        subjectInput.classList.remove('is-valid');
        return false;
    }
    if (subject.length < 3) {
        subjectError.textContent = 'Subject must be at least 3 characters';
        subjectInput.classList.add('is-invalid');
        subjectInput.classList.remove('is-valid');
        return false;
    }
    subjectError.textContent = '';
    subjectInput.classList.remove('is-invalid');
    subjectInput.classList.add('is-valid');
    return true;
}

function validateContactMessage() {
    const messageInput = document.getElementById('contact-message');
    const messageError = document.getElementById('contact-message-error');
    if (!messageInput || !messageError) return true;
    
    const message = messageInput.value.trim();
    if (message === '') {
        messageError.textContent = 'Message cannot be empty';
        messageInput.classList.add('is-invalid');
        messageInput.classList.remove('is-valid');
        return false;
    }
    if (message.length < 10) {
        messageError.textContent = 'Message must be at least 10 characters';
        messageInput.classList.add('is-invalid');
        messageInput.classList.remove('is-valid');
        return false;
    }
    if (message.length > 500) {
        messageError.textContent = 'Message cannot exceed 500 characters';
        messageInput.classList.add('is-invalid');
        messageInput.classList.remove('is-valid');
        return false;
    }
    messageError.textContent = '';
    messageInput.classList.remove('is-invalid');
    messageInput.classList.add('is-valid');
    return true;
}
// Har image ko verify kiya gaya hai, ye lazmi chalengi
const products = [
    { name: "Premium Basmati Rice", price: "350", img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=600", cat: "Rice" },
    { name: "Pure Cooking Oil", price: "540", img: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?q=80&w=600", cat: "Oil" },
    { name: "Organic Red Lentils", price: "280", img: "https://images.unsplash.com/photo-1515942400420-2b98fed1f515?q=80&w=600", cat: "Pulses" },
    { name: "Natural Spices Pack", price: "450", img: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=600", cat: "Spices" },
    { name: "Fresh Farm Eggs", price: "300", img: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?q=80&w=600", cat: "Dairy" },
    { name: "Premium Wheat Flour", price: "160", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600", cat: "Grains" },
    { name: "Fresh Milk Pack", price: "220", img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=600", cat: "Dairy" }, // Tea ki jagah Milk
    { name: "Fresh Organic Spinach", price: "60", img: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?q=80&w=600", cat: "Vegetables" }
];

const grid = document.getElementById('productGrid');

// Function to Display Products
function displayProducts() {
    grid.innerHTML = ""; 
    products.forEach(p => {
        grid.innerHTML += `
            <div class="col-lg-3 col-md-6 mb-4 product-item" data-name="${p.name.toLowerCase()}">
                <div class="card product-card h-100 border-0 shadow-sm" style="border-radius: 15px; overflow: hidden; background: #fff;">
                    <div style="height: 200px; background: #eee;">
                        <img src="${p.img}" class="card-img-top product-img" alt="${p.name}" 
                             style="height: 100%; width: 100%; object-fit: cover;"
                             onerror="this.src='https://via.placeholder.com/400x300?text=Image+Loading...'">
                    </div>
                    <div class="card-body text-center">
                        <span class="badge bg-light text-success mb-2" style="font-size: 0.75rem;">${p.cat}</span>
                        <h6 class="fw-bold mb-1" style="font-size: 0.95rem;">${p.name}</h6>
                        <p class="text-primary fw-bold mb-3">Rs. ${p.price}</p>
                        <button class="btn btn-gradient btn-sm w-100 add-to-cart" style="border-radius: 20px; font-weight: 500;">Add to Cart</button>
                    </div>
                </div>
            </div>
        `;
    });
}

displayProducts();

// Search Filter
document.getElementById('searchInput').addEventListener('keyup', (e) => {
    const term = e.target.value.toLowerCase();
    document.querySelectorAll('.product-item').forEach(item => {
        const name = item.getAttribute('data-name');
        item.style.display = name.includes(term) ? 'block' : 'none';
    });
});

// Dark Mode
document.getElementById('darkModeToggle').addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const icon = document.querySelector('#darkModeToggle i');
    icon.classList.toggle('fa-moon');
    icon.classList.toggle('fa-sun');
});

// Cart Logic
let cartCount = 0;
document.addEventListener('click', (e) => {
    if(e.target.classList.contains('add-to-cart')) {
        cartCount++;
        document.getElementById('cartCount').innerText = cartCount;
        
        const btn = e.target;
        btn.innerText = "Added! ✓";
        btn.style.background = "#28a745";
        
        setTimeout(() => {
            btn.innerText = "Add to Cart";
            btn.style.background = ""; // Revert to CSS gradient
        }, 1000);
    }
});
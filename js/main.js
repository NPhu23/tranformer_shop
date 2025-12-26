let cart = []; // Mảng lưu trữ giỏ hàng

document.addEventListener('DOMContentLoaded', () => {
    // --- KHAI BÁO CÁC PHẦN TỬ (DOM) ---
    const productGrid = document.getElementById('product-list');
    const cartCount = document.getElementById('cart-count');
    const searchInput = document.getElementById('search-input');
    const menuItems = document.querySelectorAll('.menu-item');

    const modal = document.getElementById('product-modal');
    const closeModal = document.querySelector('.close-modal');
    
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartIcon = document.querySelector('.cart-icon');
    const closeCart = document.getElementById('close-cart');
    const overlay = document.getElementById('overlay');
    const cartItemsList = document.getElementById('cart-items');
    const totalAmount = document.getElementById('total-amount');

    // 1. Hàm vẽ sản phẩm ra màn hình chính
    function render(data) {
        productGrid.innerHTML = data.map(product => `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}" class="product-img" data-id="${product.id}">
                <div class="product-info">
                    <span class="category ${product.category.toLowerCase()}">${product.category}</span>
                    <h3>${product.name}</h3>
                    <p class="price">${product.price.toLocaleString()} VNĐ</p>
                    <button class="btn-add" data-id="${product.id}">THÊM VÀO GIỎ</button>
                </div>
            </div>
        `).join('');
    }

    // 2. Hàm cập nhật Giao diện Giỏ hàng (Sidebar)
    function updateCartUI() {
        cartCount.innerText = cart.length;
        cartItemsList.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.price.toLocaleString()} VNĐ</p>
                </div>
                <button class="remove-item" onclick="removeFromCart(${index})">🗑️</button>
            </div>
        `).join('');

        const total = cart.reduce((sum, item) => sum + item.price, 0);
        totalAmount.innerText = total.toLocaleString() + ' VNĐ';
    }

    // 3. Logic Mở Modal Chi tiết
    productGrid.addEventListener('click', (e) => {
        if (e.target.classList.contains('product-img')) {
            const productId = e.target.getAttribute('data-id');
            const product = robots.find(r => r.id == productId);
            
            // Đổ dữ liệu vào Modal
            document.getElementById('modal-img').src = product.image;
            document.getElementById('modal-name').innerText = product.name;
            document.getElementById('modal-desc').innerText = product.description;
            document.getElementById('modal-price').innerText = product.price.toLocaleString() + " VNĐ";
            
            const catSpan = document.getElementById('modal-category');
            catSpan.innerText = product.category;
            catSpan.className = `category ${product.category.toLowerCase()}`;
            
            // Gán ID vào nút "Thêm vào giỏ" trong Modal để nó biết mua con nào
            document.querySelector('.btn-add-modal').setAttribute('data-id', product.id);
            
            modal.style.display = "block";
        }
    });

    // 4. Logic Thêm vào giỏ (Dùng Event Delegation cho cả nút ở ngoài và trong Modal)
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-add') || e.target.classList.contains('btn-add-modal')) {
            const productId = e.target.getAttribute('data-id');
            const product = robots.find(r => r.id == productId);
            
            cart.push(product);
            updateCartUI();
            
            // Hiệu ứng nút bấm
            const originalText = e.target.innerText;
            e.target.innerText = "ĐÃ THÊM! ✅";
            setTimeout(() => { e.target.innerText = originalText; }, 800);
        }
    });

    // 5. Đóng/Mở các thành phần
    closeModal.onclick = () => modal.style.display = "none";
    cartIcon.onclick = () => { cartSidebar.classList.add('active'); overlay.classList.add('active'); }
    closeCart.onclick = () => { cartSidebar.classList.remove('active'); overlay.classList.remove('active'); }
    overlay.onclick = () => { 
        cartSidebar.classList.remove('active'); 
        overlay.classList.remove('active');
        modal.style.display = "none"; 
    }

    // 6. Tìm kiếm & Lọc
    searchInput.addEventListener('input', (e) => {
        const text = e.target.value.toLowerCase();
        const filtered = robots.filter(r => r.name.toLowerCase().includes(text));
        render(filtered);
    });

    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            menuItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            const filter = item.getAttribute('data-filter');
            const filtered = filter === 'all' ? robots : robots.filter(r => r.category === filter);
            render(filtered);
        });
    });

    // Hàm xóa item (phải để global)
    window.removeFromCart = (index) => {
        cart.splice(index, 1);
        updateCartUI();
    };

    // Thêm vào trong DOMContentLoaded
const btnCheckout = document.querySelector('.btn-checkout');
const successPopup = document.getElementById('order-success');
const btnCloseSuccess = document.getElementById('close-success');

// Xử lý khi bấm Thanh Toán
btnCheckout.onclick = () => {
    if (cart.length === 0) {
        alert("Giỏ hàng đang trống anh zai ơi!");
        return;
    }

    // Hiện popup thành công
    successPopup.style.display = "flex";
    
    // Xóa giỏ hàng sau khi mua
    cart = [];
    updateCartUI(); // Cập nhật lại số 0 trên icon giỏ hàng
    
    // Đóng cái sidebar giỏ hàng luôn cho gọn
    document.getElementById('cart-sidebar').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
};

// Đóng popup thành công
btnCloseSuccess.onclick = () => {
    successPopup.style.display = "none";
};

const sortPrice = document.getElementById('sort-price');
sortPrice.addEventListener('change', (e) => {
    const value = e.target.value;
    let sortedData = [...robots];
    if (value === 'low') {
        sortedData.sort((a, b) => a.price - b.price);
    } else if (value === 'high') {
        sortedData.sort((a, b) => b.price - a.price);
    }
    render(sortedData);
});

    render(robots); // Chạy lần đầu
});
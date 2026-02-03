document.addEventListener('DOMContentLoaded', function() {
    const cartItems = document.getElementById('cart-items');
    const totalElement = document.getElementById('total');
    const orderForm = document.getElementById('order-form');
    let cart = [];
    let total = 0;

    // Add to cart functionality
    document.querySelectorAll('.order-btn').forEach(button => {
        button.addEventListener('click', function() {
            const item = this.getAttribute('data-item');
            const price = parseInt(this.getAttribute('data-price'));
            
            cart.push({ item, price });
            updateCart();
        });
    });

    function updateCart() {
        cartItems.innerHTML = '';
        total = 0;
        
        cart.forEach((item, index) => {
            const li = document.createElement('li');
            li.textContent = `${item.item} - ₪${item.price}`;
            const removeBtn = document.createElement('button');
            removeBtn.textContent = 'הסר';
            removeBtn.style.marginLeft = '10px';
            removeBtn.addEventListener('click', () => {
                cart.splice(index, 1);
                updateCart();
            });
            li.appendChild(removeBtn);
            cartItems.appendChild(li);
            total += item.price;
        });
        
        totalElement.textContent = `סה"כ: ₪${total}`;
    }

    // Submit order
    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const address = document.getElementById('address').value;
        
        if (cart.length === 0) {
            alert('אנא הוסף פריטים לעגלה לפני שליחת ההזמנה');
            return;
        }
        
        const orderDetails = cart.map(item => `${item.item} (₪${item.price})`).join('\n');
        const message = `הזמנה חדשה:\n\nשם: ${name}\nטלפון: ${phone}\nכתובת: ${address}\n\nפריטים:\n${orderDetails}\n\nסה"כ: ₪${total}`;
        
        // In a real application, this would send to a server
        alert('ההזמנה נשלחה!\n\n' + message);
        
        // Clear cart and form
        cart = [];
        updateCart();
        orderForm.reset();
    });
});
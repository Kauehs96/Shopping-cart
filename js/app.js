let cartTotal;
erase();

function add() {
    // get product name, value and quantity
        let product = document.getElementById('product').value;
        let productName = product.split('-')[0];
        let productPrice = product.split('£')[1];
        let productQuantity = document.getElementById('quantity').value;
        // Checking if it's a valid number
            if (isNaN(productQuantity) || productQuantity <= 0) {
            alert("Please, insert a valid number.");
            return;
    };
    // calculate price
        let price = productPrice * productQuantity;
    // add to the cart
        let cart = document.getElementById('cart-products');
        cart.innerHTML = cart.innerHTML + `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${productQuantity}x </span> ${productName} <span class="texto-azul">£${price}</span>
        </section>`;
    // calculate cart total
        cartTotal = cartTotal + price;
        let total = document.getElementById('total-price');
        total.textContent = `£${cartTotal}`;
        document.getElementById('quantity').value = '';
};

function erase() {
    cartTotal = 0;
    document.getElementById('cart-products').innerHTML = '';
    document.getElementById('total-price').textContent = '£ 0';
};
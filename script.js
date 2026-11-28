let count = 0;

function addToCart() {
    count = count + 1;
    let cartLink = document.getElementById("cart-link");
    if (cartLink) {
        cartLink.innerText = "Cart (" + count + ")";
    }
    alert("Item added to cart! Total items: " + count);
}

let buttons = document.querySelectorAll("button");

for (let i = 0; i < buttons.length; i++) {
    let text = buttons[i].innerText;

    if (text == "Add to Cart" || text == "Add to cart") {
        buttons[i].onclick = addToCart;
    }

    if (text == "Place Order") {
        buttons[i].onclick = function () {
            alert("Order placed successfully!");
        };
    }

    if (text == "Clear Cart") {
        buttons[i].onclick = function () {
            count = 0;
            let cartLink = document.getElementById("cart-link");
            if (cartLink) {
                cartLink.innerText = "Cart (0)";
            }
            alert("Cart cleared!");
        };
    }
}

let forms = document.querySelectorAll("form");
for (let i = 0; i < forms.length; i++) {
    forms[i].onsubmit = function (event) {
        event.preventDefault();
        alert("Form submitted successfully!");
    };
}
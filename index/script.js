// ==========================================
// SCENTHUB SHOPPING CART
// ==========================================


// ADD PRODUCT TO CART
function addToCart(button, productName, price) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Check if product already exists
    let existingProduct = cart.find(
        product => product.name === productName
    );

    if (existingProduct) {

        existingProduct.quantity += 1;

    } else {

        cart.push({

            name: productName,

            price: Number(price),

            quantity: 1

        });

    }


    // Save cart
    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    // Change button text
    button.textContent = "Added to Cart ✓";

    button.disabled = true;


    // Change it back after 2 seconds
    setTimeout(function () {

        button.textContent = "Add To Cart";

        button.disabled = false;

    }, 2000);

}



// ==========================================
// DISPLAY CART
// ==========================================

function displayCart() {

    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];


    let cartItems =
        document.getElementById("cart-items");


    let totalElement =
        document.getElementById("cart-total");


    if (!cartItems) {

        return;

    }


    cartItems.innerHTML = "";


    if (cart.length === 0) {

        cartItems.innerHTML =
            "<p>Your cart is empty 🛒</p>";


        if (totalElement) {

            totalElement.textContent = "0";

        }

        return;

    }


    let total = 0;


    cart.forEach(function (product, index) {

        let productTotal =
            Number(product.price) * product.quantity;


        total += productTotal;


        let item =
            document.createElement("div");


        item.className = "cart-item";


        item.innerHTML = `

            <div>

                <h3>${product.name}</h3>

                <p>
                    Price: ₦${Number(product.price).toLocaleString()}
                </p>

                <p>
                    Quantity: ${product.quantity}
                </p>

            </div>


            <div>

                <strong>
                    ₦${productTotal.toLocaleString()}
                </strong>

                <br><br>


                <button
                    onclick="removeFromCart(${index})"
                >
                    Remove
                </button>

            </div>

        `;


        cartItems.appendChild(item);

    });


    if (totalElement) {

        totalElement.textContent =
            total.toLocaleString();

    }

}



// ==========================================
// REMOVE PRODUCT
// ==========================================

function removeFromCart(index) {

    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];


    cart.splice(index, 1);


    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    displayCart();

}



// ==========================================
// LOAD CART WHEN PAGE OPENS
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        displayCart();

    }
);

// ==========================================
// SCENTHUB PAYMENT
// ==========================================

function checkout() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        alert("Your cart is empty. Please add a perfume first.");
        return;
    }

    let name = document.getElementById("customer-name").value.trim();
    let email = document.getElementById("customer-email").value.trim();

    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    if (email === "") {
        alert("Please enter your email.");
        return;
    }

    // Calculate total price
    let total = 0;

    cart.forEach(function(product) {
        total += Number(product.price) * product.quantity;
    });

    // Convert Naira to Kobo
    let amountInKobo = Math.round(total * 100);

    // YOUR PAYSTACK PUBLIC KEY
    const publicKey = "YOUR_PAYSTACK_PUBLIC_KEY";

    // Open Paystack
    const popup = new PaystackPop();

    popup.newTransaction({

        key: publicKey,

        email: email,

        amount: amountInKobo,

        currency: "NGN",

        firstName: name,

        channels: [
            "card",
            "bank",
            "ussd",
            "bank_transfer"
        ],

        onSuccess: function(transaction) {

            alert(
                "Payment successful! 🎉 Thank you for shopping with ScentHub ❤️"
            );

            localStorage.removeItem("cart");

            displayCart();
        },

        onCancel: function() {

            alert("Payment was cancelled.");

        },

        onError: function(error) {

            console.log(error);

            alert(
                "Payment could not be completed. Please try again."
            );

        }

    });
}
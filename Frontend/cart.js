// ===============================
// Check Login
// ===============================

if (!localStorage.getItem("token")) {
    window.location.href = "login.html";
}

console.log("cart.js loaded");

// Logged in user's email
const email = localStorage.getItem("email");

// ===============================
// Load Cart Items
// ===============================

fetch("http://localhost:8080/cart/" + email, {

    headers: {
        "Authorization": "Bearer " + localStorage.getItem("token")
    }

})

.then(response => response.json())

.then(data => {

    console.log(data);

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let total = 0;

    // ===============================
    // Empty Cart
    // ===============================

    if (data.length === 0) {

        cartItems.innerHTML = `
            <div style="text-align:center; margin-top:40px;">
                <h2>🛒 Your Cart is Empty</h2>
                <p>Add some delicious coffee!</p>
            </div>
        `;

        document.getElementById("totalPrice").innerHTML = "Total : ₹0";

        return;
    }

    // ===============================
    // Display Cart Items
    // ===============================

    data.forEach(item => {

        total += item.price * item.quantity;

        cartItems.innerHTML += `

        <div class="cart-item">

            <div>

                <h3>${item.coffeeName}</h3>

                <p>Price : ₹${item.price}</p>

                <p>Quantity : ${item.quantity}</p>

            </div>

            <button onclick="deleteItem(${item.id})">
                Remove
            </button>

        </div>

        `;

    });

    document.getElementById("totalPrice").innerHTML =
        "Total : ₹" + total;

})

.catch(error => {

    console.log(error);

});

// ===============================
// Delete Cart Item
// ===============================

function deleteItem(id) {

    fetch("http://localhost:8080/cart/delete/" + id, {

        method: "DELETE",

        headers: {
            "Authorization": "Bearer " + localStorage.getItem("token")
        }

    })

    .then(response => response.text())

    .then(data => {

        alert(data);

        location.reload();

    })

    .catch(error => console.log(error));

}

// ===============================
// Checkout
// ===============================

document.getElementById("checkoutBtn").addEventListener("click", checkout);

function checkout() {

    const email = localStorage.getItem("email");

    fetch("http://localhost:8080/order/checkout/" + email, {

        method: "POST",

        headers: {
            "Authorization": "Bearer " + localStorage.getItem("token")
        }

    })

    .then(response => response.text())

    .then(data => {

        alert(data);

        window.location.reload();

    })

    .catch(error => {

        console.log(error);

        alert("Checkout Failed");

    });

}
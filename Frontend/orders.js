// ===============================
// Check Login
// ===============================

if (!localStorage.getItem("token")) {
    window.location.href = "login.html";
}

// Logged in user's email
const email = localStorage.getItem("email");

// ===============================
// Load Orders
// ===============================

fetch("http://localhost:8080/order/" + email, {

    headers: {
        "Authorization": "Bearer " + localStorage.getItem("token")
    }

})

.then(response => response.json())

.then(data => {

    console.log(data);

    const container = document.getElementById("orderContainer");

    container.innerHTML = "";

    // ===============================
    // No Orders
    // ===============================

    if (data.length === 0) {

        container.innerHTML = `
            <div style="text-align:center; margin-top:40px;">
                <h2>📦 No Orders Yet</h2>
                <p>Place your first coffee order!</p>
            </div>
        `;

        return;
    }

    // ===============================
    // Display Orders
    // ===============================

    data.forEach(order => {

        container.innerHTML += `

        <div class="order-card">

            <h3>☕ ${order.coffeeName}</h3>

            <p><strong>Price :</strong> ₹${order.price}</p>

            <p><strong>Quantity :</strong> ${order.quantity}</p>

            <p><strong>Total :</strong> ₹${order.price * order.quantity}</p>

            <p style="color:green;"><strong>Status :</strong> Delivered ✅</p>

        </div>

        `;

    });

})

.catch(error => {

    console.log(error);

});
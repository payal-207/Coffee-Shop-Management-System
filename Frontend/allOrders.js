if (!localStorage.getItem("token")) {
    window.location.href = "login.html";
}

fetch("http://localhost:8080/order/all", {

    headers: {
        "Authorization": "Bearer " + localStorage.getItem("token")
    }

})

.then(response => {

    if (!response.ok) {
        throw new Error("Failed to load orders");
    }

    return response.json();

})

.then(data => {

    console.log(data);

    const table = document.getElementById("ordersTable");

    table.innerHTML = "";

    data.forEach(order => {

        table.innerHTML += `

        <tr>

            <td>${order.id}</td>
            <td>${order.userEmail}</td>
            <td>${order.coffeeName}</td>
            <td>₹${order.price}</td>
            <td>${order.quantity}</td>
            <td>₹${order.price * order.quantity}</td>

        </tr>

        `;

    });

})

.catch(error => {

    console.log(error);
    alert("Failed to load orders.");

});
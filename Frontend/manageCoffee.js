if (!localStorage.getItem("token")) {
    window.location.href = "login.html";
}

fetch("http://localhost:8080/coffee/all", {

    headers: {
        "Authorization": "Bearer " + localStorage.getItem("token")
    }

})

.then(response => {

    if (!response.ok) {
        throw new Error("Failed to load coffee");
    }

    return response.json();

})

.then(data => {

    console.log(data);

    const table = document.getElementById("coffeeTable");

    table.innerHTML = "";

    data.forEach(coffee => {

        table.innerHTML += `

        <tr>

            <td>${coffee.id}</td>
            <td>${coffee.name}</td>
            <td>₹${coffee.price}</td>
            <td>${coffee.category}</td>

            <td>

                <button onclick="editCoffee(${coffee.id})">
                    Edit
                </button>

                <button onclick="deleteCoffee(${coffee.id})">
                    Delete
                </button>

            </td>

        </tr>

        `;

    });

})

.catch(error => {

    console.log(error);

});

function editCoffee(id) {

    window.location.href = "editCoffee.html?id=" + id;

}
function deleteCoffee(id) {

    if (!confirm("Are you sure you want to delete this coffee?")) {
        return;
    }

    fetch("http://localhost:8080/coffee/delete/" + id, {

        method: "DELETE",

        headers: {
            "Authorization": "Bearer " + localStorage.getItem("token")
        }

    })

    .then(response => {

        if (!response.ok) {
            throw new Error("Delete Failed");
        }

        return response.text();

    })

    .then(data => {

        alert(data);

        location.reload();

    })

    .catch(error => {

        console.log(error);

        alert("Failed to delete coffee.");

    });

}
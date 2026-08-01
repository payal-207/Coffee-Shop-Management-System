const id = new URLSearchParams(window.location.search).get("id");

fetch("http://localhost:8080/coffee/all", {

    headers: {
        "Authorization": "Bearer " + localStorage.getItem("token")
    }

})

.then(response => response.json())

.then(data => {

    const coffee = data.find(c => c.id == id);

    document.getElementById("name").value = coffee.name;
    document.getElementById("description").value = coffee.description;
    document.getElementById("price").value = coffee.price;
    document.getElementById("category").value = coffee.category;
    document.getElementById("image").value = coffee.image;

});

document.getElementById("updateCoffeeBtn").addEventListener("click", () => {

    const coffee = {

        name: document.getElementById("name").value,
        description: document.getElementById("description").value,
        price: document.getElementById("price").value,
        category: document.getElementById("category").value,
        image: document.getElementById("image").value

    };

    fetch("http://localhost:8080/coffee/update/" + id, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + localStorage.getItem("token")
        },

        body: JSON.stringify(coffee)

    })

    .then(response => {

        if (!response.ok) {
            throw new Error("Update Failed");
        }

        return response.json();

    })

    .then(data => {

        alert("Coffee Updated Successfully!");

        window.location.href = "manageCoffee.html";

    })

    .catch(error => {

        console.log(error);

        alert("Failed to update coffee.");

    });

});
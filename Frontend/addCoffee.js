document.getElementById("addCoffeeBtn").addEventListener("click", addCoffee);

function addCoffee() {

    const coffee = {

        name: document.getElementById("name").value,
        description: document.getElementById("description").value,
        price: document.getElementById("price").value,
        category: document.getElementById("category").value,
        image: document.getElementById("image").value

    };

    fetch("http://localhost:8080/coffee/add", {

        method: "POST",

        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + localStorage.getItem("token")
        },

        body: JSON.stringify(coffee)

    })

    .then(response => {

        if (!response.ok) {
            throw new Error("Failed to add coffee");
        }

        return response.json();

    })

    .then(data => {

        alert("Coffee Added Successfully! ☕");

        console.log(data);

        document.getElementById("name").value = "";
        document.getElementById("description").value = "";
        document.getElementById("price").value = "";
        document.getElementById("category").value = "";
        document.getElementById("image").value = "";

    })

    .catch(error => {

        console.log(error);
        alert("Failed to add coffee.");

    });

}
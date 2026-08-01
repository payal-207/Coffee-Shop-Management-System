if (!localStorage.getItem("token")) {
    window.location.href = "login.html";
}

const token = localStorage.getItem("token");

// Coffee Count
fetch("http://localhost:8080/coffee/count", {
    headers: {
        "Authorization": "Bearer " + token
    }
})
.then(response => response.json())
.then(data => {
    document.getElementById("coffeeCount").innerHTML = data;
});

// Order Count
fetch("http://localhost:8080/order/count", {
    headers: {
        "Authorization": "Bearer " + token
    }
})
.then(response => response.json())
.then(data => {
    document.getElementById("orderCount").innerHTML = data;
});

// Revenue
fetch("http://localhost:8080/order/revenue", {
    headers: {
        "Authorization": "Bearer " + token
    }
})
.then(response => response.json())
.then(data => {
    document.getElementById("totalRevenue").innerHTML = data;
});
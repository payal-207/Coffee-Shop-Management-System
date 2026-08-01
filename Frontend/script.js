// Check if user is logged in
if (!localStorage.getItem("token")) {
    window.location.href = "login.html";
}

const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");

// Mobile menu open
menuOpenButton.addEventListener("click", () => {
    document.body.classList.toggle("show-mobile-menu");
});

// Mobile menu close
menuCloseButton.addEventListener("click", () => {
    menuOpenButton.click();
});

// Initialize Swiper
const swiper = new Swiper('.slider-wrapper', {

    loop: true,
    spaceBetween: 0,

    pagination: {
        el: '.swiper-pagination',
    },

    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

    breakpoints: {
        0: {
            slidesPerView: 1
        },
        768: {
            slidesPerView: 1
        },
        1024: {
            slidesPerView: 1
        }
    }

});


// ===============================
// Backend connection
// ===============================

fetch("http://localhost:8080/coffee/all", {

    headers: {
        "Authorization": "Bearer " + localStorage.getItem("token")
    }

})

.then(response => {

    console.log("Status:", response.status);

    if (!response.ok) {
        throw new Error("HTTP Error : " + response.status);
    }

    return response.json();

})

.then(data => {

    console.log("Coffee Data:", data);

    const menuList = document.querySelector(".menu-list");

    menuList.innerHTML = "";

    data.forEach(coffee => {

        menuList.innerHTML += `
<li class="menu-item">

    <img src="${coffee.image}" class="menu-image">

    <h3 class="name">${coffee.name}</h3>

    <p class="text">${coffee.description}</p>

    <p>Price: ₹${coffee.price}</p>

    <button
        class="cart-btn"
        onclick="addToCart('${coffee.name}', ${coffee.price})">
        Add to Cart
    </button>

</li>
`;

    });

})

.catch(error => {

    console.log("Backend Error:", error);

});


// ===============================
// Add to Cart
// ===============================

function addToCart(coffeeName, price) {

    const cartData = {

        userEmail: localStorage.getItem("email"),
        coffeeName: coffeeName,
        price: price,
        quantity: 1

    };

    fetch("http://localhost:8080/cart/add", {

        method: "POST",

        headers: {

            "Content-Type": "application/json",
            "Authorization": "Bearer " + localStorage.getItem("token")

        },

        body: JSON.stringify(cartData)

    })

    .then(response => {

        if (!response.ok) {
            throw new Error("Failed to add item. Status: " + response.status);
        }

        return response.json();

    })

    .then(data => {

        alert("Item added to cart!");
        console.log(data);

    })

    .catch(error => {

        console.log(error);
        alert("Failed to add item.");

    });
}


    document.getElementById("logoutBtn").addEventListener("click", function(e) {

    e.preventDefault();

    localStorage.removeItem("token");
    localStorage.removeItem("email");

    alert("Logged out successfully!");

    window.location.href = "login.html";

});


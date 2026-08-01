document.getElementById("loginBtn").addEventListener("click", function () {

    const loginData = {

        email: document.getElementById("email").value,
        password: document.getElementById("password").value

    };

    fetch("http://localhost:8080/user/login", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(loginData)

    })

    .then(response => {

        if(!response.ok){
            throw new Error("Invalid Email or Password");
        }

        return response.json();

    })

    .then(data => {

    localStorage.setItem("token", data.token);
    localStorage.setItem("email", loginData.email);
    localStorage.setItem("role", data.role);

    alert("Login Successful!");

    if (data.role === "ADMIN") {
        window.location.href = "admin.html";
    } else {
        window.location.href = "index.html";
    }

})
    .catch(error => {

        alert(error.message);

    });

});
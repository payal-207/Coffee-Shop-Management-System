document.getElementById("registerBtn").addEventListener("click", function () {

    const user = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value,
        role: "USER"
    };

    fetch("http://localhost:8080/user/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(user)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Registration Failed");
        }
        return response.json();
    })
    .then(data => {
        alert("Registration Successful!");

        window.location.href = "login.html";
    })
    .catch(error => {
        alert(error.message);
    });

});
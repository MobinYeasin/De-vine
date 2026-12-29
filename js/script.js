let email = document.getElementById("email");
let password = document.getElementById("password");
let loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", () => {

    if (email.value.includes("@") && password.value.length >= 6) {
        window.location.href = "dashboard.html";
    } else {
        alert("Please enter a valid email and password");
    }

});
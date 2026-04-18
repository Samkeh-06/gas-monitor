// Show/hide password
function togglePassword(){
    let pass = document.getElementById("password");
    pass.type = pass.type === "password" ? "text" : "password";
}

// Signup function
function signup(){
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let role = document.getElementById("role").value;
    let apartment = document.getElementById("apartment").value;

    fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({username, password, role, apartment})
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("message").innerText = data.message;

        if(data.message === "User created successfully"){
            setTimeout(() => {
                window.location.href = "login.html";
            }, 1500);
        }
    });
}

// 👇 Apartment field toggle based on role
document.getElementById("role").addEventListener("change", function(){
    let role = this.value;
    let apartmentBox = document.getElementById("apartmentBox");

    if(role === "admin"){
        apartmentBox.style.display = "none";
    } else {
        apartmentBox.style.display = "block";
    }
});
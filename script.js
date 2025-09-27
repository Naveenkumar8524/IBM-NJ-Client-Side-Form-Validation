document.getElementById("registrationForm").addEventListener("submit", function(e) {
    e.preventDefault(); // Prevent form from submitting

    // Get form values
    let username = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    let isValid = true;

    // Username validation
    if (username.length < 3) {
        document.getElementById("usernameError").innerText = "Username must be at least 3 characters long.";
        isValid = false;
    } else {
        document.getElementById("usernameError").innerText = "";
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        document.getElementById("emailError").innerText = "Enter a valid email address.";
        isValid = false;
    } else {
        document.getElementById("emailError").innerText = "";
    }

    // Password validation
    if (password.length < 6) {
        document.getElementById("passwordError").innerText = "Password must be at least 6 characters long.";
        isValid = false;
    } else {
        document.getElementById("passwordError").innerText = "";
    }

    // If valid, display success message
    if (isValid) {
        alert("Registration Successful!");
        saveToLocal(username, email, password);
    }
});

function saveToLocal(username, email, password) {
    let user = {
        username: username,
        email: email,
        password: password
    };

    // Save to localStorage
    localStorage.setItem("user", JSON.stringify(user));
    console.log("Data saved:", user);
}

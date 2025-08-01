// frontend/src/login.js
document.addEventListener("DOMContentLoaded", function() {
    const loginForm = document.getElementById("loginForm");
    
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();
        
        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;

        fetch("https://your-backend-url.com/api/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ username, password })
        })
        .then(response => {
            if (response.ok) {
                return response.json();
            } else {
                throw new Error("Login failed");
            }
        })
        .then(data => {
            // Assuming the backend returns a token or user info
            localStorage.setItem("user", JSON.stringify(data));
            window.location.href = "dashboard.html"; // Redirect to dashboard
        })
        .catch(error => {
            alert(error.message); // Show alert for failed attempts
        });
    });
});
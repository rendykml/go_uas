// frontend/src/dashboard.js
document.addEventListener("DOMContentLoaded", function() {
    const userInfoContainer = document.getElementById("user-info");

    // Simulate fetching user data
    const userData = JSON.parse(localStorage.getItem("userData"));

    if (userData) {
        userInfoContainer.innerHTML = `
            <h1>Welcome, ${userData.username}!</h1>
            <p>Email: ${userData.email}</p>
        `;
    } else {
        userInfoContainer.innerHTML = `
            <h1>No user data found. Please log in.</h1>
        `;
    }
});
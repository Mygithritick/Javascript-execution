function store(e) {
    e.preventDefault();

    let username = document.querySelector("#email").value;
    let password = document.querySelector("#password").value;

    // Get existing users OR empty array
    let users = JSON.parse(localStorage.getItem("login")) || [];

    let payload = {
        username,
        password
    };

    users.push(payload); // Add new user
    localStorage.setItem("login", JSON.stringify(users));

    console.log("Saved:", payload);
}

// Select the button correctly
let btn = document.querySelector("button");
btn.addEventListener("click", store);

// Show all stored users in console
let data = JSON.parse(localStorage.getItem("login")) || [];
console.log("All users:", data);


const form = document.querySelector(".form-box");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    // Get form data
    const firstname = document.getElementById("firstname").value;
    const lastname = document.getElementById("lastname").value;
    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // Create user object
    const userData = {
        firstname: firstname,
        lastname: lastname,
        username: username,
        email: email,
        password: password
    };

    try {
        const response = await fetch("http://127.0.0.1:8000/users/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        });

        const data = await response.json();

        if (response.ok) {
            alert("Account created successfully!");
            console.log(data);

            window.location.href = "login.html";
        } else {
            alert(data.detail || "Registration failed.");
        }

    } catch (error) {
        console.error("Registration error:", error);
        alert("Could not connect to server.");
    }
});

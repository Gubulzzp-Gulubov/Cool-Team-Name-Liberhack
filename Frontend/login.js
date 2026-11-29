const form = document.querySelector(".form-box");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    // Get login data
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const userData = {
        email: email,
        password: password
    };

    try {
        const response = await fetch("http://127.0.0.1:8000/users/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        });

        const data = await response.json();

        if (response.ok) {
            alert("Login successful!");
            console.log(data);

            window.location.href = "index.html";

        } else {
            alert(data.detail || "Invalid email or password.");
        }

    } catch (error) {
        console.error("Login error:", error);
        alert("Could not connect to server.");
    }
});

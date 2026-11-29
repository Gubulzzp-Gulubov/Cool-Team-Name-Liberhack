
const searchInput = document.getElementById("searchInput");
const resultsContainer = document.getElementById("resultsContainer");

// Search when the user types
searchInput.addEventListener("input", async () => {
    const name = searchInput.value.trim();

    if (name === "") {
        resultsContainer.innerHTML = "";
        return;
    }

    try {
        const response = await fetch(
            `http://127.0.0.1:8000/instruments/search?name=${encodeURIComponent(name)}`
        );

        if (!response.ok) {
            throw new Error("Search request failed");
        }

        const instruments = await response.json();

        resultsContainer.innerHTML = "";

        instruments.forEach(instrument => {
            const item = document.createElement("div");

            item.classList.add("result-item");

            item.innerHTML = `
                <h3>${instrument.name}</h3>
            `;

            resultsContainer.appendChild(item);
        });

    } catch (error) {
        console.error("Search error:", error);
        resultsContainer.innerHTML = "<p>Could not load results.</p>";
    }
});

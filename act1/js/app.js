const gallery = document.getElementById("gallery");

async function loadImages() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/photos?_limit=10");
        const data = await response.json();

        data.forEach(photo => {
            const card = document.createElement("div");
            card.classList.add("card");

            card.innerHTML = `
                <img src="https://picsum.photos/300/200?random=${photo.id}" alt="${photo.title}">
                <p><strong>ID:</strong> ${photo.id}</p>
                <p>${photo.title}</p>
            `;

            gallery.appendChild(card);
        });

    } catch (error) {
        console.error("Error cargando imágenes:", error);
        gallery.innerHTML = "<p>Error cargando imágenes</p>";
    }
}

loadImages();
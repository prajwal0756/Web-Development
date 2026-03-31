const container = document.getElementById("userContainer");
const loadingText = document.getElementById("loading");

fetch("https://jsonplaceholder.typicode.com/users")
.then(response => response.json())
.then(users => {

    loadingText.remove();

    users.forEach(user => {

        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <h3>${user.name}</h3>
            <p class="email"><strong>Email:</strong> ${user.email}</p>
            <p><strong>Phone:</strong> ${user.phone}</p>
            <p><strong>Website:</strong> ${user.website}</p>
            <p class="company"><strong>Company:</strong> ${user.company.name}</p>
        `;

        container.appendChild(card);
    });

})
.catch(error => {
    loadingText.textContent = "Failed to load users!";
    console.error(error);
});
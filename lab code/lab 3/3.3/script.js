const addBtn = document.getElementById("addBtn");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const tableBody = document.querySelector("#dataTable tbody");

addBtn.addEventListener("click", function() {

    const name = nameInput.value.trim();
    const age = ageInput.value.trim();

    // Simple validation
    if (name === "" || age === "") {
        alert("Please enter both name and age.");
        return;
    }

    // Create new row
    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${name}</td>
        <td>${age}</td>
        <td><button class="delete-btn">Delete</button></td>
    `;

    // Add delete functionality
    row.querySelector(".delete-btn").addEventListener("click", function() {
        row.remove();
    });

    // Append row to table
    tableBody.appendChild(row);

    // Clear inputs
    nameInput.value = "";
    ageInput.value = "";
});
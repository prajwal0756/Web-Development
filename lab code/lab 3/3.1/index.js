const itemInput = document.getElementById("input-item")
const form = document.getElementById("form-id")
const itemContainer = document.getElementById('item-container')
const addItemButton = document.getElementById('add-item-button')
const removeItemButton = document.getElementById('remove-item-button')

form.addEventListener("submit", e => {
    e.preventDefault()
    console.log("hello")

    const itemText = itemInput.value
    if(!itemText){
        alert("Input text cannot be empty");
        return;
    }

    const newChild = document.createElement("div")
    newChild.classList.add("item")
    newChild.innerText = itemText;
    
    itemContainer.appendChild(newChild)
    itemInput.value = ""
    form.style.display = "none";
});

addItemButton.addEventListener("click", e=>{
    form.style.display = form.style.display === "none" ? "block":"none" 
})

removeItemButton.addEventListener("click", e=>{
    const childNode = itemContainer.lastElementChild
    itemContainer.removeChild(childNode)
})





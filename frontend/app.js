const API = "/items";

// GET - Display all items
async function getItems() {

    const response = await fetch(API);
    const items = await response.json();

    const table = document.getElementById("itemList");

    table.innerHTML = "";

    items.forEach(item => {

        table.innerHTML += `
            <tr>
                <td>${item.id}</td>
                <td>${item.name}</td>
                <td>${item.cost}</td>
                <td>${item.quantity}</td>

                <td>
                    <button onclick="editItem(${item.id},
                        '${item.name}', ${item.cost}, ${item.quantity})">
                        Edit
                    </button>

                    <button onclick="deleteItem(${item.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}


// POST / PUT - Save or Update item
async function saveItem() {

    const id = document.getElementById("itemId").value;

    const item = {
        name: document.getElementById("name").value,
        cost: Number(document.getElementById("cost").value),
        quantity: Number(document.getElementById("quantity").value)
    };

    if (!item.name.trim() || item.cost <= 0 ||
        item.quantity < 0 ||
        document.getElementById("cost").value === "" ||
        document.getElementById("quantity").value === "") {
        alert("Please enter valid item details");
        return;
    }

    let method = id ? "PUT" : "POST";
    let url = id ? `${API}/${id}` : API;

    const response = await fetch(url, {
        method: method,
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(item)
    });

    if (response.ok) {
        alert("Item saved successfully");
        clearForm();
        getItems();
    } else {
        alert("Something went wrong");
    }
}


// Edit item
function editItem(id, name, cost, quantity) {

    document.getElementById("itemId").value = id;
    document.getElementById("name").value = name;
    document.getElementById("cost").value = cost;
    document.getElementById("quantity").value = quantity;
}


// DELETE - Delete item
async function deleteItem(id) {

    if (!confirm("Are you sure you want to delete?")) return;

    const response = await fetch(`${API}/${id}`, {
        method: "DELETE"
    });

    if (response.ok) {
        alert("Item deleted successfully");
        getItems();
    }
}


// Clear input fields
function clearForm() {

    document.getElementById("itemId").value = "";
    document.getElementById("name").value = "";
    document.getElementById("cost").value = "";
    document.getElementById("quantity").value = "";
}


// Load items when application opens
getItems();
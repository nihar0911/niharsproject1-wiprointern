let editIndex = null;
let sortAscending = true;

// Load data on page load
window.onload = function () {
    displayData();
};

// Save data (Create / Update)
function saveData() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();

    if (!name || !email) {
        alert("Please enter both Name and Email.");
        return;
    }

    let records = JSON.parse(localStorage.getItem("crudData")) || [];

    if (editIndex === null) {
        // Create
        records.push({ name, email });
    } else {
        // Update
        records[editIndex] = { name, email };
        editIndex = null;
        document.getElementById("form-title").innerText = "Add Record";
    }

    localStorage.setItem("crudData", JSON.stringify(records));
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    displayData(true);
}

// Display data (Read)
function displayData(isNew = false) {
    let records = JSON.parse(localStorage.getItem("crudData")) || [];
    let tableBody = document.querySelector("#dataTable tbody");
    tableBody.innerHTML = "";

    records.forEach((record, index) => {
        let row = document.createElement("tr");
        if (isNew && index === records.length - 1) row.classList.add("fade-in");
        row.innerHTML = `
            <td>${record.name}</td>
            <td>${record.email}</td>
            <td>
                <button class="edit-btn" onclick="editData(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteData(${index})">Delete</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Edit data (Update)
function editData(index) {
    let records = JSON.parse(localStorage.getItem("crudData")) || [];
    document.getElementById("name").value = records[index].name;
    document.getElementById("email").value = records[index].email;
    editIndex = index;
    document.getElementById("form-title").innerText = "Edit Record";
}

// Delete data (Delete)
function deleteData(index) {
    let records = JSON.parse(localStorage.getItem("crudData")) || [];
    if (confirm("Are you sure you want to delete this record?")) {
        records.splice(index, 1);
        localStorage.setItem("crudData", JSON.stringify(records));
        displayData();
    }
}

// Search data
function searchData() {
    let filter = document.getElementById("search").value.toLowerCase();
    let records = JSON.parse(localStorage.getItem("crudData")) || [];
    let tableBody = document.querySelector("#dataTable tbody");
    tableBody.innerHTML = "";

    records.filter(record => record.name.toLowerCase().includes(filter))
        .forEach((record, index) => {
            let row = document.createElement("tr");
            row.innerHTML = `
                <td>${record.name}</td>
                <td>${record.email}</td>
                <td>
                    <button class="edit-btn" onclick="editData(${index})">Edit</button>
                    <button class="delete-btn" onclick="deleteData(${index})">Delete</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
}

// Sort data
function sortData() {
    let records = JSON.parse(localStorage.getItem("crudData")) || [];
    records.sort((a, b) => {
        return sortAscending
            ? a.name.localeCompare(b.name)
            : b.name.localeCompare(a.name);
    });
    sortAscending = !sortAscending;
    localStorage.setItem("crudData", JSON.stringify(records));
    displayData();
}
